import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useGetComplaintStatistics } from "@/hooks/useQueries";
import { useRouter } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  CreditCard,
  Phone,
  Settings,
  Users,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Wifi,
    title: "Internet Issues",
    desc: "Slow speed, connectivity drops, no signal",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Phone,
    title: "Call Issues",
    desc: "Dropped calls, poor quality, network errors",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: CreditCard,
    title: "Billing Problems",
    desc: "Wrong charges, payment failures, invoices",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: Settings,
    title: "Other Issues",
    desc: "Account issues, service requests & more",
    color: "bg-sky-50 text-sky-600",
  },
];

const features = [
  {
    icon: CheckCircle2,
    label: "Fast Resolution",
    desc: "Issues resolved within hours",
  },
  { icon: Clock, label: "24/7 Tracking", desc: "Monitor your ticket anytime" },
  {
    icon: Users,
    label: "Dedicated Support",
    desc: "Expert team on every case",
  },
  {
    icon: BarChart3,
    label: "Real-time Updates",
    desc: "Live status notifications",
  },
];

const recentTickets = [
  {
    id: "CS-10041",
    issue: "Internet Speed Issue",
    status: "Resolved",
    date: "Mar 28, 2026",
    statusColor: "bg-green-100 text-green-700",
  },
  {
    id: "CS-10039",
    issue: "Billing Discrepancy",
    status: "In Progress",
    date: "Mar 27, 2026",
    statusColor: "bg-blue-100 text-blue-700",
  },
  {
    id: "CS-10037",
    issue: "Call Drop Problem",
    status: "Pending",
    date: "Mar 26, 2026",
    statusColor: "bg-amber-100 text-amber-700",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const { data: stats } = useGetComplaintStatistics();

  const kpis = [
    {
      label: "Total Tickets",
      value: stats ? Number(stats.total).toString() : "1,248",
      icon: BarChart3,
      color: "text-blue-600",
    },
    {
      label: "Resolved",
      value: stats ? Number(stats.resolved).toString() : "1,094",
      icon: CheckCircle2,
      color: "text-green-600",
    },
    {
      label: "In Progress",
      value: stats ? Number(stats.inProgress).toString() : "98",
      icon: Clock,
      color: "text-indigo-600",
    },
    {
      label: "Pending",
      value: stats ? Number(stats.pending).toString() : "56",
      icon: Users,
      color: "text-amber-600",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #DCEEFF 0%, #EAF4FF 60%, #F0F7FF 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #B8DCFF 0%, transparent 50%), radial-gradient(circle at 80% 20%, #DCEEFF 0%, transparent 40%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/70 border border-blue-200 rounded-full px-3 py-1 text-xs font-medium text-[#1E6FAE] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Support Portal · Available 24/7
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#0B3D66] leading-tight mb-4">
                Customer Support &{" "}
                <span className="text-[#1E6FAE]">Service Portal</span>
              </h1>
              <p className="text-base md:text-lg text-[#4B5563] mb-8 leading-relaxed">
                Report issues, track progress, and get quick resolutions. Our
                dedicated team ensures your problems are solved swiftly.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-[#0B3D66] hover:bg-[#0A2E4E] text-white rounded-xl px-7 shadow-card transition-all duration-200"
                  onClick={() => router.navigate({ to: "/submit" })}
                  data-ocid="hero.primary_button"
                >
                  Raise Complaint <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#0B3D66] text-[#0B3D66] hover:bg-[#0B3D66] hover:text-white rounded-xl px-7 transition-all duration-200"
                  onClick={() => router.navigate({ to: "/track" })}
                  data-ocid="hero.secondary_button"
                >
                  Track Status
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden md:flex justify-center"
            >
              <img
                src="/assets/generated/hero-support-illustration.dim_560x420.png"
                alt="Customer support"
                className="w-full max-w-md rounded-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-10 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <Card
                  className="cursor-pointer hover:shadow-card-hover transition-all duration-200 border-border"
                  onClick={() => router.navigate({ to: "/submit" })}
                >
                  <CardContent className="p-5 flex flex-col items-center text-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${svc.color}`}
                    >
                      <svc.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[#0F1720]">
                        {svc.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {svc.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main band */}
      <section className="flex-1 bg-[#F3F7FB] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <Card className="shadow-card border-border">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-bold text-[#0F1720]">
                      Submit a Complaint
                    </h2>
                    <Button
                      size="sm"
                      className="bg-[#0B3D66] text-white hover:bg-[#0A2E4E] rounded-lg"
                      onClick={() => router.navigate({ to: "/submit" })}
                      data-ocid="submit.primary_button"
                    >
                      Open Form
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {[
                      "Full Name",
                      "Mobile Number",
                      "Issue Type",
                      "Description",
                    ].map((field) => (
                      <div key={field} className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-muted-foreground">
                          {field}
                        </span>
                        <div className="h-10 bg-[#F3F7FB] rounded-lg border border-border flex items-center px-3">
                          <span className="text-xs text-muted-foreground">
                            Enter {field.toLowerCase()}…
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-[#1E6FAE] font-medium">
                      💡 Internet issues → High priority → resolved within 4–6
                      hours
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Card className="shadow-card border-border">
                <CardContent className="p-5">
                  <h3 className="font-bold text-[#0F1720] mb-3">
                    Track Your Ticket
                  </h3>
                  <div className="flex gap-2">
                    <div className="flex-1 h-10 bg-[#F3F7FB] rounded-lg border border-border flex items-center px-3">
                      <span className="text-xs text-muted-foreground">
                        e.g. CS-12345
                      </span>
                    </div>
                    <Button
                      size="sm"
                      className="bg-[#1E6FAE] hover:bg-[#1557A0] text-white"
                      onClick={() => router.navigate({ to: "/track" })}
                      data-ocid="track.primary_button"
                    >
                      Check
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-card border-border flex-1">
                <CardContent className="p-5">
                  <h3 className="font-bold text-[#0F1720] mb-3">
                    Recent Ticket Updates
                  </h3>
                  <div className="space-y-3">
                    {recentTickets.map((ticket, i) => (
                      <div
                        key={ticket.id}
                        className="flex items-center justify-between p-3 bg-[#F3F7FB] rounded-lg"
                        data-ocid={`tickets.item.${i + 1}`}
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#0B3D66]">
                            {ticket.id}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {ticket.issue}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {ticket.date}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${ticket.statusColor}`}
                        >
                          {ticket.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-10 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-[#0F1720]">
              Admin Dashboard Overview
            </h2>
            <Button
              variant="outline"
              size="sm"
              className="border-[#0B3D66] text-[#0B3D66] hover:bg-[#0B3D66] hover:text-white"
              onClick={() => router.navigate({ to: "/admin" })}
              data-ocid="stats.button"
            >
              View Dashboard
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <Card className="shadow-card border-border">
                  <CardContent className="p-5 flex flex-col gap-1">
                    <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                    <p className="text-2xl font-bold text-[#0F1720]">
                      {kpi.value}
                    </p>
                    <p className="text-xs text-muted-foreground">{kpi.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-[#F3F7FB] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#0F1720]">
              Why Choose SolveWay?
            </h2>
            <p className="text-muted-foreground mt-2">
              Fast, reliable, and transparent support
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center p-5 bg-white rounded-xl shadow-card border border-border"
              >
                <div className="w-12 h-12 bg-[#DCEEFF] rounded-full flex items-center justify-center mb-3">
                  <f.icon className="w-5 h-5 text-[#0B3D66]" />
                </div>
                <p className="font-semibold text-sm text-[#0F1720]">
                  {f.label}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
