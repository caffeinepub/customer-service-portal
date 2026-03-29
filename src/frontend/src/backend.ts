import { Actor, HttpAgent } from "@dfinity/agent";
import { IDL } from "@dfinity/candid";
import type { backendInterface as _backendInterface } from "./backend.d";
export type { backendInterface } from "./backend.d";
export { IssueType, Priority, Status, UserRole } from "./backend.d";

export interface CreateActorOptions {
  agentOptions?: Record<string, unknown>;
  identity?: unknown;
  agent?: HttpAgent;
  processError?: (e: unknown) => never;
}

export class ExternalBlob {
  private _bytes: Uint8Array | null = null;
  private _url: string | null = null;
  public onProgress?: (progress: number) => void;

  constructor(bytes?: Uint8Array) {
    if (bytes) this._bytes = bytes;
  }

  static fromURL(url: string): ExternalBlob {
    const blob = new ExternalBlob();
    blob._url = url;
    return blob;
  }

  static fromBytes(bytes: Uint8Array): ExternalBlob {
    return new ExternalBlob(bytes);
  }

  async getBytes(): Promise<Uint8Array> {
    if (this._bytes) return this._bytes;
    if (this._url) {
      const response = await fetch(this._url);
      const buffer = await response.arrayBuffer();
      this._bytes = new Uint8Array(buffer);
      return this._bytes;
    }
    return new Uint8Array();
  }

  getURL(): string | null {
    return this._url;
  }
}

// Augment the backendInterface with authorization methods added by MixinAuthorization
declare module "./backend.d" {
  interface backendInterface {
    _initializeAccessControlWithSecret(secret: string): Promise<void>;
  }
}

const idlFactory = (({ IDL: I }: { IDL: typeof IDL }) => {
  const IssueType = I.Variant({
    internet: I.Null,
    call: I.Null,
    billing: I.Null,
    other: I.Null,
  });
  const Priority = I.Variant({
    high: I.Null,
    medium: I.Null,
    low: I.Null,
  });
  const Status = I.Variant({
    pending: I.Null,
    inProgress: I.Null,
    resolved: I.Null,
  });
  const UserRole = I.Variant({
    admin: I.Null,
    user: I.Null,
    guest: I.Null,
  });
  const Complaint = I.Record({
    status: Status,
    issueType: IssueType,
    name: I.Text,
    createdAt: I.Int,
    submittedBy: I.Text,
    description: I.Text,
    mobileNumber: I.Text,
    ticketId: I.Text,
    submittedByPrincipal: I.Principal,
    priority: Priority,
    estimatedResolutionTime: I.Int,
  });
  const SubmitComplaintRequest = I.Record({
    issueType: IssueType,
    name: I.Text,
    submittedBy: I.Text,
    description: I.Text,
    mobileNumber: I.Text,
  });
  const UserProfile = I.Record({ name: I.Text });
  return I.Service({
    _initializeAccessControlWithSecret: I.Func([I.Text], [], []),
    assignCallerUserRole: I.Func([I.Principal, UserRole], [], []),
    getAllComplaints: I.Func([], [I.Vec(Complaint)], ["query"]),
    getAllComplaintsByPriority: I.Func([Priority], [I.Vec(Complaint)], ["query"]),
    getAllComplaintsByStatus: I.Func([Status], [I.Vec(Complaint)], ["query"]),
    getAllComplaintsSorted: I.Func([], [I.Vec(Complaint)], ["query"]),
    getAllOpenComplaints: I.Func([], [I.Vec(Complaint)], ["query"]),
    getCallerUserProfile: I.Func([], [I.Opt(UserProfile)], ["query"]),
    getCallerUserRole: I.Func([], [UserRole], ["query"]),
    getComplaintById: I.Func([I.Text], [Complaint], ["query"]),
    getComplaintStatistics: I.Func(
      [],
      [I.Record({
        resolved: I.Nat,
        total: I.Nat,
        pending: I.Nat,
        highPriority: I.Nat,
        mediumPriority: I.Nat,
        lowPriority: I.Nat,
        inProgress: I.Nat,
      })],
      ["query"],
    ),
    getComplaintsByIssueType: I.Func([IssueType], [I.Vec(Complaint)], ["query"]),
    getComplaintsByTimeRange: I.Func([I.Int, I.Int], [I.Vec(Complaint)], ["query"]),
    getComplaintsByUser: I.Func([I.Text], [I.Vec(Complaint)], ["query"]),
    getUserProfile: I.Func([I.Principal], [I.Opt(UserProfile)], ["query"]),
    isCallerAdmin: I.Func([], [I.Bool], ["query"]),
    saveCallerUserProfile: I.Func([UserProfile], [], []),
    searchComplaintsByName: I.Func([I.Text], [I.Vec(Complaint)], ["query"]),
    submitComplaint: I.Func([SubmitComplaintRequest], [I.Text], []),
    updateComplaintStatus: I.Func([I.Text, Status], [], []),
  });
}) as unknown as IDL.InterfaceFactory;

export function createActor(
  canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  options?: CreateActorOptions,
): _backendInterface {
  const agent = (options?.agent as HttpAgent) ?? new HttpAgent((options?.agentOptions ?? {}) as Record<string, unknown>);
  return Actor.createActor(idlFactory, { agent, canisterId }) as unknown as _backendInterface;
}
