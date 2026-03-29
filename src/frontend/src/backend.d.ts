import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Complaint {
    status: Status;
    issueType: IssueType;
    name: string;
    createdAt: bigint;
    submittedBy: string;
    description: string;
    mobileNumber: string;
    ticketId: string;
    submittedByPrincipal: Principal;
    priority: Priority;
    estimatedResolutionTime: bigint;
}
export interface SubmitComplaintRequest {
    issueType: IssueType;
    name: string;
    submittedBy: string;
    description: string;
    mobileNumber: string;
}
export interface UserProfile {
    name: string;
}
export enum IssueType {
    internet = "internet",
    other = "other",
    call = "call",
    billing = "billing"
}
export enum Priority {
    low = "low",
    high = "high",
    medium = "medium"
}
export enum Status {
    resolved = "resolved",
    pending = "pending",
    inProgress = "inProgress"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllComplaints(): Promise<Array<Complaint>>;
    getAllComplaintsByPriority(priority: Priority): Promise<Array<Complaint>>;
    getAllComplaintsByStatus(status: Status): Promise<Array<Complaint>>;
    getAllComplaintsSorted(): Promise<Array<Complaint>>;
    getAllOpenComplaints(): Promise<Array<Complaint>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getComplaintById(ticketId: string): Promise<Complaint>;
    getComplaintStatistics(): Promise<{
        resolved: bigint;
        total: bigint;
        pending: bigint;
        highPriority: bigint;
        mediumPriority: bigint;
        lowPriority: bigint;
        inProgress: bigint;
    }>;
    getComplaintsByIssueType(issueType: IssueType): Promise<Array<Complaint>>;
    getComplaintsByTimeRange(startTime: bigint, endTime: bigint): Promise<Array<Complaint>>;
    getComplaintsByUser(submittedBy: string): Promise<Array<Complaint>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchComplaintsByName(name: string): Promise<Array<Complaint>>;
    submitComplaint(request: SubmitComplaintRequest): Promise<string>;
    updateComplaintStatus(ticketId: string, newStatus: Status): Promise<void>;
}
