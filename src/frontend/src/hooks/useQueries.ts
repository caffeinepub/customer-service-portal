import { IssueType, Priority, Status } from "@/backend";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetAllComplaints() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["complaints"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllComplaints();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetComplaintById(ticketId: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["complaint", ticketId],
    queryFn: async () => {
      if (!actor || !ticketId) return null;
      try {
        return await actor.getComplaintById(ticketId);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!ticketId,
    retry: false,
  });
}

export function useGetComplaintStatistics() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["complaint-stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getComplaintStatistics();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["user-role"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitComplaint() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request: {
      name: string;
      mobileNumber: string;
      issueType: IssueType;
      description: string;
      submittedBy: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitComplaint(request);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
      queryClient.invalidateQueries({ queryKey: ["complaint-stats"] });
    },
  });
}

export function useUpdateComplaintStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      ticketId,
      newStatus,
    }: { ticketId: string; newStatus: Status }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateComplaintStatus(ticketId, newStatus);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
      queryClient.invalidateQueries({ queryKey: ["complaint-stats"] });
    },
  });
}

export { IssueType, Status, Priority };
