import { UserRole } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useGetCallerUserRole } from "@/hooks/useQueries";
import { Link, useRouter } from "@tanstack/react-router";
import { Headphones, Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, clear, loginStatus } = useInternetIdentity();
  const { data: userRole } = useGetCallerUserRole();
  const router = useRouter();
  const isLoggedIn = !!identity;
  const isAdmin = userRole === UserRole.admin;

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Submit Complaint", to: "/submit" },
    { label: "Track Status", to: "/track" },
    { label: "Dashboard", to: "/admin" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl"
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0B3D66] flex items-center justify-center">
              <Headphones className="w-4 h-4 text-white" />
            </div>
            <span className="text-[#0B3D66]">SolveWay</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-medium text-muted-foreground hover:text-[#0B3D66] transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            {isAdmin && (
              <Badge className="bg-[#0B3D66] text-white hover:bg-[#0A2E4E]">
                <ShieldCheck className="w-3 h-3 mr-1" />
                Admin
              </Badge>
            )}
            {isLoggedIn ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => clear()}
                className="border-[#0B3D66] text-[#0B3D66] hover:bg-[#0B3D66] hover:text-white transition-all"
                data-ocid="nav.button"
              >
                Logout
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => router.navigate({ to: "/login" })}
                className="bg-[#0B3D66] hover:bg-[#0A2E4E] text-white rounded-full px-5 transition-all"
                disabled={loginStatus === "logging-in"}
                data-ocid="nav.button"
              >
                Login
              </Button>
            )}
          </div>
          <button
            type="button"
            className="md:hidden p-2 rounded-md"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-3 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium hover:text-[#0B3D66] py-1"
              onClick={() => setMobileOpen(false)}
              data-ocid="nav.link"
            >
              {link.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                clear();
                setMobileOpen(false);
              }}
              data-ocid="nav.button"
            >
              Logout
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => {
                router.navigate({ to: "/login" });
                setMobileOpen(false);
              }}
              className="bg-[#0B3D66] text-white"
              data-ocid="nav.button"
            >
              Login
            </Button>
          )}
        </div>
      )}
    </header>
  );
}
