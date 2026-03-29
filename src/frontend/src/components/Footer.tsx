import { Headphones, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer className="bg-[#0A2E4E] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#1E6FAE] flex items-center justify-center">
                <Headphones className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">SolveWay</span>
            </div>
            <p className="text-sm text-blue-200 leading-relaxed">
              Professional customer support & complaint management. Fast
              resolutions, every time.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>
                <a href="#/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/submit"
                  className="hover:text-white transition-colors"
                >
                  Submit Complaint
                </a>
              </li>
              <li>
                <a
                  href="#/track"
                  className="hover:text-white transition-colors"
                >
                  Track Status
                </a>
              </li>
              <li>
                <a
                  href="#/admin"
                  className="hover:text-white transition-colors"
                >
                  Admin Dashboard
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-blue-200">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1E6FAE]" />
                1800-123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1E6FAE]" />
                support@solveway.in
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#1E6FAE] mt-0.5" />
                Mumbai, Maharashtra, India
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support Hours</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>Mon – Fri: 8 AM – 10 PM</li>
              <li>Sat – Sun: 9 AM – 6 PM</li>
              <li className="mt-3">
                <span className="inline-flex items-center gap-1 bg-green-800 text-green-200 text-xs px-2 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Live Chat Available
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#1E3A5A] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-blue-300">
          <p>
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p>All rights reserved · SolveWay</p>
        </div>
      </div>
    </footer>
  );
}
