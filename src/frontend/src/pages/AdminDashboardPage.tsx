import { Priority, Status } from "@/backend";
import type { Complaint } from "@/backend.d";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useGetAllComplaints,
  useGetComplaintStatistics,
  useIsCallerAdmin,
  useUpdateComplaintStatus,
} from "@/hooks/useQueries";
import { useRouter } from "@tanstack/react-router";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Clock,
  Loader2,
  MoreVertical,
  ShieldAlert,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

function formatDate(ns: bigint) {
  const ms = Number(ns) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const resolutionLabels: Record<string, string> = {
  internet: "4–6 hrs",
  call: "1–2 days",
  billing: "2–3 days",
  other: "2–3 days",
};

const SKELETONS = [0, 1, 2, 3, 4];
const MOBILE_SKELETONS = [0, 1, 2, 3];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: stats, isLoading: statsLoading } = useGetComplaintStatistics();
  const { data: allComplaints = [], isLoading: complaintsLoading } =
    useGetAllComplaints();
  const { mutateAsync: updateStatus, isPending: updatingStatus } =
    useUpdateComplaintStatus();
  const [statusFilter, setStatusFilter] = useState<"all" | Status>("all");
  const [priorityFilter, setPriorityFilter] = useState<"all" | Priority>("all");

  useEffect(() => {
    if (!adminLoading && isAdmin === false) router.navigate({ to: "/login" });
  }, [isAdmin, adminLoading, router]);

  const filtered = allComplaints.filter((c: Complaint) => {
    const statusOk = statusFilter === "all" || c.status === statusFilter;
    const priorityOk =
      priorityFilter === "all" || c.priority === priorityFilter;
    return statusOk && priorityOk;
  });

  async function handleStatusUpdate(ticketId: string, newStatus: Status) {
    try {
      await updateStatus({ ticketId, newStatus });
      toast.success(`Status updated to ${newStatus}`);
    } catch {
      toast.error("Failed to update status");
    }
  }

  const kpis = [
    {
      label: "Total Tickets",
      value: stats ? Number(stats.total) : 0,
      icon: BarChart3,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Pending",
      value: stats ? Number(stats.pending) : 0,
      icon: AlertCircle,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "In Progress",
      value: stats ? Number(stats.inProgress) : 0,
      icon: Clock,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Resolved",
      value: stats ? Number(stats.resolved) : 0,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  if (adminLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main
          className="flex-1 flex items-center justify-center bg-[#F3F7FB]"
          data-ocid="admin.loading_state"
        >
          <Loader2 className="w-10 h-10 animate-spin text-[#1E6FAE]" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main
          className="flex-1 flex items-center justify-center bg-[#F3F7FB] p-4"
          data-ocid="admin.error_state"
        >
          <Card className="max-w-md w-full shadow-card border-border">
            <CardContent className="p-8 text-center">
              <ShieldAlert className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-[#0B3D66] mb-2">
                Access Denied
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                You need admin privileges to access this dashboard.
              </p>
              <Button
                className="bg-[#0B3D66] text-white"
                onClick={() => router.navigate({ to: "/login" })}
                data-ocid="admin.primary_button"
              >
                Go to Login
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-[#F3F7FB] py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-2xl font-bold text-[#0B3D66]">
              Admin Dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage and resolve all customer complaints
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Card
                  className="shadow-card border-border"
                  data-ocid="admin.card"
                >
                  <CardContent className="p-5">
                    <div
                      className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center mb-3`}
                    >
                      <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                    </div>
                    {statsLoading ? (
                      <Skeleton className="h-8 w-16 mb-1" />
                    ) : (
                      <p className="text-2xl font-bold text-[#0F1720]">
                        {kpi.value}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">{kpi.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="shadow-card border-border mb-5">
            <CardContent className="p-4 flex flex-wrap gap-3 items-center">
              <span className="text-sm font-medium text-[#0F1720]">
                Filter by:
              </span>
              <Select
                value={statusFilter}
                onValueChange={(v) => setStatusFilter(v as "all" | Status)}
              >
                <SelectTrigger className="w-40" data-ocid="admin.select">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value={Status.pending}>Pending</SelectItem>
                  <SelectItem value={Status.inProgress}>In Progress</SelectItem>
                  <SelectItem value={Status.resolved}>Resolved</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={priorityFilter}
                onValueChange={(v) => setPriorityFilter(v as "all" | Priority)}
              >
                <SelectTrigger className="w-40" data-ocid="admin.select">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value={Priority.high}>High</SelectItem>
                  <SelectItem value={Priority.medium}>Medium</SelectItem>
                  <SelectItem value={Priority.low}>Low</SelectItem>
                </SelectContent>
              </Select>
              <Badge
                variant="outline"
                className="ml-auto border-[#0B3D66] text-[#0B3D66]"
              >
                {filtered.length} results
              </Badge>
            </CardContent>
          </Card>

          {/* Desktop table */}
          <Card className="shadow-card border-border hidden md:block">
            <CardHeader className="pb-0">
              <CardTitle className="text-base font-semibold text-[#0F1720]">
                All Complaints
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {complaintsLoading ? (
                <div className="p-6 space-y-3" data-ocid="admin.loading_state">
                  {SKELETONS.map((k) => (
                    <Skeleton key={k} className="h-12 w-full" />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div
                  className="p-10 text-center text-muted-foreground"
                  data-ocid="admin.empty_state"
                >
                  No complaints found for the selected filters.
                </div>
              ) : (
                <Table data-ocid="admin.table">
                  <TableHeader>
                    <TableRow className="bg-[#F3F7FB]">
                      <TableHead>Ticket ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Est. Time</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((c: Complaint) => (
                      <TableRow
                        key={c.ticketId}
                        className="hover:bg-[#F3F7FB] transition-colors"
                        data-ocid="admin.row"
                      >
                        <TableCell className="font-mono text-xs font-semibold text-[#0B3D66]">
                          {c.ticketId}
                        </TableCell>
                        <TableCell className="text-sm">{c.name}</TableCell>
                        <TableCell className="capitalize text-sm">
                          {c.issueType}
                        </TableCell>
                        <TableCell>
                          <PriorityBadge priority={c.priority} />
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={c.status} />
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {formatDate(c.createdAt)}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {resolutionLabels[c.issueType] ?? "—"}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                disabled={updatingStatus}
                                data-ocid="admin.dropdown_menu"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() =>
                                  handleStatusUpdate(c.ticketId, Status.pending)
                                }
                              >
                                Mark Pending
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() =>
                                  handleStatusUpdate(
                                    c.ticketId,
                                    Status.inProgress,
                                  )
                                }
                              >
                                Mark In Progress
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() =>
                                  handleStatusUpdate(
                                    c.ticketId,
                                    Status.resolved,
                                  )
                                }
                              >
                                Mark Resolved
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {complaintsLoading ? (
              <div className="space-y-3" data-ocid="admin.loading_state">
                {MOBILE_SKELETONS.map((k) => (
                  <Skeleton key={k} className="h-24 w-full rounded-xl" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="text-center py-10 text-muted-foreground"
                data-ocid="admin.empty_state"
              >
                No complaints found.
              </div>
            ) : (
              filtered.map((c: Complaint) => (
                <Card
                  key={c.ticketId}
                  className="shadow-card border-border"
                  data-ocid="admin.card"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-mono text-xs font-bold text-[#0B3D66]">
                          {c.ticketId}
                        </p>
                        <p className="text-sm font-medium text-[#0F1720]">
                          {c.name}
                        </p>
                      </div>
                      <StatusBadge status={c.status} />
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <PriorityBadge priority={c.priority} />
                      <span className="text-xs text-muted-foreground capitalize">
                        {c.issueType}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {formatDate(c.createdAt)}
                      </span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs"
                            disabled={updatingStatus}
                            data-ocid="admin.dropdown_menu"
                          >
                            Update Status
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusUpdate(c.ticketId, Status.pending)
                            }
                          >
                            Mark Pending
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusUpdate(c.ticketId, Status.inProgress)
                            }
                          >
                            Mark In Progress
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              handleStatusUpdate(c.ticketId, Status.resolved)
                            }
                          >
                            Mark Resolved
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
