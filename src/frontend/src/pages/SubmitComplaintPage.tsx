import type { IssueType } from "@/backend";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useSubmitComplaint } from "@/hooks/useQueries";
import { useRouter } from "@tanstack/react-router";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Loader2,
  Phone,
  Settings,
  Wifi,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const issueConfig: Record<
  string,
  {
    priority: string;
    resolution: string;
    icon: React.ElementType;
    color: string;
    badgeClass: string;
  }
> = {
  internet: {
    priority: "High",
    resolution: "4–6 hours",
    icon: Wifi,
    color: "text-red-600",
    badgeClass: "bg-red-100 text-red-700 border-red-200",
  },
  call: {
    priority: "Medium",
    resolution: "1–2 days",
    icon: Phone,
    color: "text-yellow-600",
    badgeClass: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },
  billing: {
    priority: "Low",
    resolution: "2–3 days",
    icon: CreditCard,
    color: "text-green-600",
    badgeClass: "bg-green-100 text-green-700 border-green-200",
  },
  other: {
    priority: "Low",
    resolution: "2–3 days",
    icon: Settings,
    color: "text-green-600",
    badgeClass: "bg-green-100 text-green-700 border-green-200",
  },
};

export default function SubmitComplaintPage() {
  const router = useRouter();
  const { identity, login } = useInternetIdentity();
  const { mutateAsync: submitComplaint, isPending } = useSubmitComplaint();
  const [form, setForm] = useState({
    name: "",
    mobileNumber: "",
    issueType: "",
    description: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(
    null,
  );
  const selectedIssue = form.issueType ? issueConfig[form.issueType] : null;

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Full name is required";
    if (!/^[0-9]{10}$/.test(form.mobileNumber))
      errs.mobileNumber = "Enter a valid 10-digit mobile number";
    if (!form.issueType) errs.issueType = "Please select an issue type";
    if (!form.description.trim() || form.description.length < 10)
      errs.description = "Description must be at least 10 characters";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    try {
      const ticketId = await submitComplaint({
        name: form.name,
        mobileNumber: form.mobileNumber,
        issueType: form.issueType as IssueType,
        description: form.description,
        submittedBy: identity?.getPrincipal().toString() ?? "anonymous",
      });
      setSubmittedTicketId(ticketId);
      toast.success("Complaint submitted successfully!");
    } catch {
      toast.error("Failed to submit complaint. Please try again.");
    }
  }

  function copyTicketId() {
    if (submittedTicketId) {
      navigator.clipboard.writeText(submittedTicketId);
      toast.success("Ticket ID copied!");
    }
  }

  if (!identity) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center bg-[#F3F7FB] py-16 px-4">
          <Card
            className="shadow-card border-border max-w-md w-full"
            data-ocid="submit.card"
          >
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-[#DCEEFF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-[#0B3D66]" />
              </div>
              <h2 className="text-xl font-bold text-[#0B3D66] mb-2">
                Login Required
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Please sign in to submit a complaint and track your issues.
              </p>
              <Button
                className="w-full bg-[#0B3D66] hover:bg-[#0A2E4E] text-white"
                onClick={() => login()}
                data-ocid="submit.primary_button"
              >
                Sign In Now
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  if (submittedTicketId) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center bg-[#F3F7FB] py-16 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md"
          >
            <Card
              className="shadow-card border-border"
              data-ocid="submit.success_state"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-[#0B3D66] mb-1">
                  Complaint Submitted!
                </h2>
                <p className="text-sm text-muted-foreground mb-5">
                  Your issue has been registered. Track it using the Ticket ID
                  below.
                </p>
                <div className="bg-[#F3F7FB] rounded-xl p-4 border border-border mb-4">
                  <p className="text-xs text-muted-foreground mb-1">
                    Your Ticket ID
                  </p>
                  <p className="text-2xl font-bold text-[#0B3D66]">
                    {submittedTicketId}
                  </p>
                </div>
                {selectedIssue && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-5">
                    <Clock className="w-4 h-4 text-[#1E6FAE] inline mr-1" />
                    <span className="text-sm text-[#1E6FAE] font-medium">
                      Resolve within {selectedIssue.resolution}
                    </span>
                  </div>
                )}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 border-[#0B3D66] text-[#0B3D66]"
                    onClick={copyTicketId}
                    data-ocid="submit.secondary_button"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy ID
                  </Button>
                  <Button
                    className="flex-1 bg-[#0B3D66] hover:bg-[#0A2E4E] text-white"
                    onClick={() => router.navigate({ to: "/track" })}
                    data-ocid="submit.primary_button"
                  >
                    Track Status
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-[#F3F7FB] py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="shadow-card border-border" data-ocid="submit.card">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-[#0B3D66]">
                  Submit a Complaint
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Fill in the details below. We’ll get back to you promptly.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-sm font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className={errors.name ? "border-red-400" : ""}
                      data-ocid="submit.input"
                    />
                    {errors.name && (
                      <p
                        className="text-xs text-red-500"
                        data-ocid="submit.error_state"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="mobile" className="text-sm font-medium">
                      Mobile Number
                    </Label>
                    <Input
                      id="mobile"
                      placeholder="10-digit mobile number"
                      value={form.mobileNumber}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, mobileNumber: e.target.value }))
                      }
                      maxLength={10}
                      className={errors.mobileNumber ? "border-red-400" : ""}
                      data-ocid="submit.input"
                    />
                    {errors.mobileNumber && (
                      <p
                        className="text-xs text-red-500"
                        data-ocid="submit.error_state"
                      >
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Issue Type</Label>
                    <Select
                      value={form.issueType}
                      onValueChange={(val) =>
                        setForm((p) => ({ ...p, issueType: val }))
                      }
                    >
                      <SelectTrigger
                        className={errors.issueType ? "border-red-400" : ""}
                        data-ocid="submit.select"
                      >
                        <SelectValue placeholder="Select issue type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="internet">
                          🌐 Internet Issue
                        </SelectItem>
                        <SelectItem value="call">📞 Call Issue</SelectItem>
                        <SelectItem value="billing">
                          💳 Billing Problem
                        </SelectItem>
                        <SelectItem value="other">⚙️ Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.issueType && (
                      <p
                        className="text-xs text-red-500"
                        data-ocid="submit.error_state"
                      >
                        {errors.issueType}
                      </p>
                    )}
                  </div>
                  <AnimatePresence>
                    {selectedIssue && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <selectedIssue.icon
                              className={`w-4 h-4 ${selectedIssue.color}`}
                            />
                            <span className="text-sm text-[#1E6FAE] font-medium">
                              Your issue will be resolved within{" "}
                              {selectedIssue.resolution}
                            </span>
                          </div>
                          <Badge className={selectedIssue.badgeClass}>
                            {selectedIssue.priority} Priority
                          </Badge>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="space-y-1.5">
                    <Label htmlFor="desc" className="text-sm font-medium">
                      Description
                    </Label>
                    <Textarea
                      id="desc"
                      placeholder="Describe your issue in detail…"
                      rows={4}
                      value={form.description}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, description: e.target.value }))
                      }
                      className={errors.description ? "border-red-400" : ""}
                      data-ocid="submit.textarea"
                    />
                    {errors.description && (
                      <p
                        className="text-xs text-red-500"
                        data-ocid="submit.error_state"
                      >
                        {errors.description}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-11 bg-[#0B3D66] hover:bg-[#0A2E4E] text-white rounded-xl font-semibold transition-all"
                    disabled={isPending}
                    data-ocid="submit.submit_button"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      "Submit Complaint"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
