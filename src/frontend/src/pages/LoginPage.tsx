import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useRouter } from "@tanstack/react-router";
import { Headphones, Loader2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();
  const { login, loginStatus, identity } = useInternetIdentity();

  useEffect(() => {
    if (identity) router.navigate({ to: "/" });
  }, [identity, router]);

  const isLoggingIn = loginStatus === "logging-in";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center bg-[#F3F7FB] py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="shadow-card border-border" data-ocid="login.card">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-[#DCEEFF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-[#0B3D66]" />
              </div>
              <CardTitle className="text-2xl font-bold text-[#0B3D66]">
                Welcome Back
              </CardTitle>
              <CardDescription>
                Sign in to submit complaints and track your issues
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-start gap-3 p-3 bg-[#F3F7FB] rounded-lg">
                <ShieldCheck className="w-5 h-5 text-[#1E6FAE] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#0F1720]">
                    Secure Authentication
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    We use Internet Identity for secure, password-free login.
                  </p>
                </div>
              </div>
              <Button
                className="w-full bg-[#0B3D66] hover:bg-[#0A2E4E] text-white h-11 rounded-xl text-sm font-semibold transition-all"
                onClick={() => login()}
                disabled={isLoggingIn}
                data-ocid="login.primary_button"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  "Sign In with Internet Identity"
                )}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Don’t have an account?{" "}
                <button
                  type="button"
                  className="text-[#1E6FAE] hover:underline"
                  onClick={() => login()}
                >
                  Create one for free
                </button>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
