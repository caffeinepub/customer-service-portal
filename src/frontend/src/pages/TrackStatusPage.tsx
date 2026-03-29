import { Status } from "@/backend";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useGetComplaintById } from "@/hooks/useQueries";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const resolutionLabels: Record<string, string> = {
  internet: "4–6 hours",
  call: "1–2 days",
  billing: "2–3 days",
  other: "2–3 days",
};

export default function TrackStatusPage() {
  const [inputTicket, setInputTicket] = useState("");
  const [searchTicket, setSearchTicket] = useState("");
  const {
    data: complaint,
    isLoading,
    isFetched,
  } = useGetComplaintById(searchTicket);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearchTicket(inputTicket.trim());
  }

  const timelineSteps = [
    { label: "Submitted", done: true },
    {
      label: "In Progress",
      done: complaint
        ? complaint.status === Status.inProgress ||
          complaint.status === Status.resolved
        : false,
    },
    {
      label: "Resolved",
      done: complaint ? complaint.status === Status.resolved : false,
    },
  ];

  function formatDate(ns: bigint) {
    const ms = Number(ns) / 1_000_000;
    return new Date(ms).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-[#F3F7FB] py-10 px-4">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="shadow-card border-border" data-ocid="track.card">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-[#0B3D66]">
                  Track Your Complaint
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Enter your Ticket ID to view the current status.
                </p>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={handleSearch}
                  className="flex gap-2"
                  data-ocid="track.panel"
                >
                  <Input
                    placeholder="Enter Ticket ID e.g. CS-12345"
                    value={inputTicket}
                    onChange={(e) => setInputTicket(e.target.value)}
                    className="flex-1"
                    data-ocid="track.search_input"
                  />
                  <Button
                    type="submit"
                    className="bg-[#0B3D66] hover:bg-[#0A2E4E] text-white"
                    disabled={isLoading}
                    data-ocid="track.primary_button"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Search className="w-4 h-4" />
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-6 flex justify-center"
                data-ocid="track.loading_state"
              >
                <Loader2 className="w-8 h-8 animate-spin text-[#1E6FAE]" />
              </motion.div>
            )}
            {!isLoading && isFetched && searchTicket && !complaint && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6"
                data-ocid="track.error_state"
              >
                <Card className="border-red-200 bg-red-50">
                  <CardContent className="p-6 flex items-center gap-3">
                    <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
                    <div>
                      <p className="font-semibold text-red-700">
                        Ticket Not Found
                      </p>
                      <p className="text-sm text-red-600">
                        No complaint found with ID “{searchTicket}”. Please
                        check and try again.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            {!isLoading && complaint && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 space-y-4"
                data-ocid="track.success_state"
              >
                <Card className="shadow-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Ticket ID
                        </p>
                        <p className="text-xl font-bold text-[#0B3D66]">
                          {complaint.ticketId}
                        </p>
                      </div>
                      <StatusBadge status={complaint.status} />
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Name</p>
                        <p className="font-medium text-[#0F1720]">
                          {complaint.name}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Mobile</p>
                        <p className="font-medium text-[#0F1720]">
                          {complaint.mobileNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Issue Type
                        </p>
                        <p className="font-medium capitalize text-[#0F1720]">
                          {complaint.issueType}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Priority
                        </p>
                        <PriorityBadge priority={complaint.priority} />
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-muted-foreground">
                          Submitted On
                        </p>
                        <p className="font-medium text-[#0F1720]">
                          {formatDate(complaint.createdAt)}
                        </p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-muted-foreground">
                          Description
                        </p>
                        <p className="text-[#4B5563] leading-relaxed">
                          {complaint.description}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#1E6FAE] shrink-0" />
                      <span className="text-sm text-[#1E6FAE] font-medium">
                        Estimated resolution:{" "}
                        {resolutionLabels[complaint.issueType] ?? "2–3 days"}
                      </span>
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-card border-border">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-[#0F1720] mb-4">
                      Resolution Progress
                    </h3>
                    <div className="flex items-center">
                      {timelineSteps.map((step, i) => (
                        <div
                          key={step.label}
                          className="flex items-center flex-1"
                        >
                          <div className="flex flex-col items-center flex-1">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${step.done ? "bg-green-500 border-green-500 text-white" : "bg-white border-gray-300 text-gray-300"}`}
                            >
                              {step.done ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                <span className="text-xs font-bold">
                                  {i + 1}
                                </span>
                              )}
                            </div>
                            <p
                              className="text-xs mt-1 text-center font-medium"
                              style={{
                                color: step.done ? "#16A34A" : "#9CA3AF",
                              }}
                            >
                              {step.label}
                            </p>
                          </div>
                          {i < timelineSteps.length - 1 && (
                            <div
                              className={`h-0.5 flex-1 mb-5 transition-all ${timelineSteps[i + 1].done ? "bg-green-500" : "bg-gray-200"}`}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
}
