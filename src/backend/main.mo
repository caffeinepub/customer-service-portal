import Map "mo:core/Map";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Order "mo:core/Order";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  type IssueType = {
    #internet;
    #call;
    #billing;
    #other;
  };

  module IssueType {
    public func compare(issueType1 : IssueType, issueType2 : IssueType) : Order.Order {
      switch (issueType1, issueType2) {
        case (#internet, #internet) { #equal };
        case (#internet, _) { #less };
        case (#call, #internet) { #greater };
        case (#call, #call) { #equal };
        case (#call, _) { #less };
        case (#billing, #other) { #less };
        case (#billing, #billing) { #equal };
        case (#billing, #internet) { #greater };
        case (#billing, #call) { #greater };
        case (#other, #other) { #equal };
        case (#other, _) { #greater };
      };
    };
  };

  type Priority = {
    #high;
    #medium;
    #low;
  };

  module Priority {
    public func compare(priority1 : Priority, priority2 : Priority) : Order.Order {
      switch (priority1, priority2) {
        case (#high, #high) { #equal };
        case (#high, _) { #less };
        case (#medium, #high) { #greater };
        case (#medium, #medium) { #equal };
        case (#medium, #low) { #less };
        case (#low, #low) { #equal };
        case (#low, _) { #greater };
      };
    };
  };

  module Status {
    public type Status = {
      #pending;
      #inProgress;
      #resolved;
    };
    public func compare(status1 : Status, status2 : Status) : Order.Order {
      switch (status1, status2) {
        case (#pending, #pending) { #equal };
        case (#pending, _) { #less };
        case (#inProgress, #pending) { #greater };
        case (#inProgress, #inProgress) { #equal };
        case (#inProgress, #resolved) { #less };
        case (#resolved, #resolved) { #equal };
        case (#resolved, _) { #greater };
      };
    };
  };

  type Status = Status.Status;

  type Complaint = {
    ticketId : Text;
    name : Text;
    mobileNumber : Text;
    issueType : IssueType;
    priority : Priority;
    description : Text;
    status : Status;
    createdAt : Int;
    estimatedResolutionTime : Int;
    submittedBy : Text;
    submittedByPrincipal : Principal;
  };

  module Complaint {
    public func compareByPriorityAndStatus(complaint1 : Complaint, complaint2 : Complaint) : Order.Order {
      switch (Priority.compare(complaint1.priority, complaint2.priority)) {
        case (#equal) { Status.compare(complaint1.status, complaint2.status) };
        case (order) { order };
      };
    };

    public func compareByCreatedAt(complaint1 : Complaint, complaint2 : Complaint) : Order.Order {
      Int.compare(complaint1.createdAt, complaint2.createdAt);
    };
  };

  var complaintCounter = 0;
  let complaints = Map.empty<Text, Complaint>();

  func generateTicketId() : Text {
    complaintCounter += 1;
    let idText = complaintCounter.toText();
    let numZeros = if (idText.size() >= 5) {
      0;
    } else {
      5 - idText.size();
    };
    let zeros = Array.repeat('0', numZeros).toText();
    "CS-" # zeros # idText;
  };

  func getPriority(issueType : IssueType) : Priority {
    switch (issueType) {
      case (#internet) { #high };
      case (#call) { #medium };
      case (#billing) { #low };
      case (#other) { #low };
    };
  };

  func getEstimatedResolutionTime(priority : Priority) : Int {
    let oneDayInNanos = 24 * 60 * 60 * 1000000000;
    let currentTime = Time.now();

    switch (priority) {
      case (#high) { currentTime + (2 * 60 * 60 * 1000000000) };
      case (#medium) { currentTime + (2 * oneDayInNanos) };
      case (#low) { currentTime + (3 * oneDayInNanos) };
    };
  };

  public type SubmitComplaintRequest = {
    name : Text;
    mobileNumber : Text;
    issueType : IssueType;
    description : Text;
    submittedBy : Text;
  };

  public shared ({ caller }) func submitComplaint(request : SubmitComplaintRequest) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit complaints");
    };

    let ticketId = generateTicketId();
    let priority = getPriority(request.issueType);
    let estimatedResolutionTime = getEstimatedResolutionTime(priority);
    let createdAt = Time.now();

    let complaint : Complaint = {
      ticketId;
      name = request.name;
      mobileNumber = request.mobileNumber;
      issueType = request.issueType;
      priority;
      description = request.description;
      status = #pending;
      createdAt;
      estimatedResolutionTime;
      submittedBy = request.submittedBy;
      submittedByPrincipal = caller;
    };

    complaints.add(ticketId, complaint);
    ticketId;
  };

  public query ({ caller }) func getComplaintById(ticketId : Text) : async Complaint {
    let complaint = switch (complaints.get(ticketId)) {
      case (null) { Runtime.trap("Complaint not found") };
      case (?complaint) { complaint };
    };

    // Users can only view their own complaints, admins can view all
    if (not AccessControl.isAdmin(accessControlState, caller) and complaint.submittedByPrincipal != caller) {
      Runtime.trap("Unauthorized: You can only view your own complaints");
    };

    complaint;
  };

  public query ({ caller }) func getAllComplaintsByStatus(status : Status) : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all complaints");
    };

    complaints.values().toArray().filter(
      func(complaint) {
        complaint.status == status;
      }
    );
  };

  public query ({ caller }) func getAllComplaintsByPriority(priority : Priority) : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all complaints");
    };

    complaints.values().toArray().filter(
      func(complaint) {
        complaint.priority == priority;
      }
    );
  };

  public shared ({ caller }) func updateComplaintStatus(ticketId : Text, newStatus : Status) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update complaint status");
    };

    let existingComplaint = switch (complaints.get(ticketId)) {
      case (null) { Runtime.trap("Complaint not found") };
      case (?complaint) { complaint };
    };

    let updatedComplaint = {
      existingComplaint with
      status = newStatus;
    };

    complaints.add(ticketId, updatedComplaint);
  };

  public query ({ caller }) func getAllComplaintsSorted() : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all complaints");
    };

    complaints.values().toArray().sort(
      Complaint.compareByPriorityAndStatus
    );
  };

  public query ({ caller }) func searchComplaintsByName(name : Text) : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can search complaints");
    };

    complaints.values().toArray().filter(
      func(complaint) {
        complaint.name.contains(#text name);
      }
    );
  };

  public query ({ caller }) func getComplaintsByUser(submittedBy : Text) : async [Complaint] {
    let filteredComplaints = complaints.values().toArray().filter(
      func(complaint) {
        complaint.submittedBy == submittedBy;
      }
    );

    // Users can only view their own complaints, admins can view any user's complaints
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      filteredComplaints.filter(
        func(complaint) {
          complaint.submittedByPrincipal == caller;
        }
      );
    } else {
      filteredComplaints;
    };
  };

  public query ({ caller }) func getAllComplaints() : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all complaints");
    };

    complaints.values().toArray().sort(Complaint.compareByCreatedAt);
  };

  public query ({ caller }) func getComplaintsByTimeRange(startTime : Int, endTime : Int) : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can filter complaints by time range");
    };

    complaints.values().toArray().filter(
      func(complaint) {
        complaint.createdAt >= startTime and complaint.createdAt <= endTime;
      }
    );
  };

  public query ({ caller }) func getComplaintStatistics() : async {
    total : Nat;
    pending : Nat;
    inProgress : Nat;
    resolved : Nat;
    highPriority : Nat;
    mediumPriority : Nat;
    lowPriority : Nat;
  } {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view complaint statistics");
    };

    var total = 0;
    var pending = 0;
    var inProgress = 0;
    var resolved = 0;
    var highPriority = 0;
    var mediumPriority = 0;
    var lowPriority = 0;

    complaints.values().forEach(
      func(complaint) {
        total += 1;

        switch (complaint.status) {
          case (#pending) { pending += 1 };
          case (#inProgress) { inProgress += 1 };
          case (#resolved) { resolved += 1 };
        };

        switch (complaint.priority) {
          case (#high) { highPriority += 1 };
          case (#medium) { mediumPriority += 1 };
          case (#low) { lowPriority += 1 };
        };
      }
    );

    {
      total;
      pending;
      inProgress;
      resolved;
      highPriority;
      mediumPriority;
      lowPriority;
    };
  };

  public query ({ caller }) func getComplaintsByIssueType(issueType : IssueType) : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can filter complaints by issue type");
    };

    complaints.values().toArray().filter(
      func(complaint) {
        complaint.issueType == issueType;
      }
    );
  };

  public query ({ caller }) func getAllOpenComplaints() : async [Complaint] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view open complaints");
    };

    complaints.values().toArray().filter(
      func(complaint) {
        complaint.status == #pending or complaint.status == #inProgress;
      }
    );
  };
};
