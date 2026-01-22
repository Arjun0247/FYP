"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const [username, setUsername] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  // ✅ Sync navbar with localStorage
  const syncAuth = () => {
    const user = localStorage.getItem("username");
    setUsername(user);
  };

  useEffect(() => {
    syncAuth();
  }, [pathname]); // 👈 triggers on route change

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUsername(null);
    router.push("/");
  };

  const navigateTo = (path) => {
    router.push(path);
  };

  const isActive = (path) => pathname === path;

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Navbar */}
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 backdrop-blur-md border-b border-cyan-500/10 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              BioPredictor
            </div>
          </div>

          <nav className="flex items-center gap-6">
            <button
              onClick={() => navigateTo("/")}
              className={`transition-colors text-sm font-medium ${
                isActive("/")
                  ? "text-cyan-300 hover:text-cyan-100"
                  : "text-gray-400 hover:text-cyan-300"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo("/predict")}
              className={`transition-colors text-sm font-medium ${
                isActive("/predict")
                  ? "text-cyan-300 hover:text-cyan-100"
                  : "text-gray-400 hover:text-cyan-300"
              }`}
            >
              Predict
            </button>
            {username && (
              <button
                onClick={() => navigateTo("/dashboard")}
                className={`transition-colors text-sm font-medium ${
                  isActive("/dashboard")
                    ? "text-cyan-300 hover:text-cyan-100"
                    : "text-gray-400 hover:text-cyan-300"
                }`}
              >
                Dashboard
              </button>
            )}
            {username ? (
              <div className="flex items-center gap-4">
                <span className="text-cyan-200 text-sm">
                  Welcome, <b>{username}</b>
                </span>
                <button
                  onClick={logout}
                  className="text-gray-400 hover:text-red-400 transition-colors text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigateTo("/login")}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-all"
              >
                Sign In
              </button>
            )}
          </nav>
        </header>

        {/* Page Content */}
        <main className="min-h-screen w-full flex justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 pt-17">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border-t border-cyan-500/10">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              {/* Brand Section */}
              <div className="md:col-span-1">
                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">
                  BioPredictor
                </div>
                <p className="text-gray-400 text-sm">
                  Advanced biometric analysis powered by cutting-edge AI technology for secure and accurate predictions.
                </p>
              </div>

              {/* Navigation Links */}
              <div>
                <h4 className="text-cyan-300 font-semibold mb-4">Navigation</h4>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => navigateTo("/")}
                      className="text-gray-400 hover:text-cyan-300 transition-colors text-sm"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => navigateTo("/predict")}
                      className="text-gray-400 hover:text-cyan-300 transition-colors text-sm"
                    >
                      Predict
                    </button>
                  </li>
                  {username && (
                    <li>
                      <button
                        onClick={() => navigateTo("/dashboard")}
                        className="text-gray-400 hover:text-cyan-300 transition-colors text-sm"
                      >
                        Dashboard
                      </button>
                    </li>
                  )}
                </ul>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-cyan-300 font-semibold mb-4">Features</h4>
                <ul className="space-y-2">
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    AI-Powered Analysis
                  </li>
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    Biometric Security
                  </li>
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    Real-time Predictions
                  </li>
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    Data Privacy
                  </li>
                </ul>
              </div>

              {/* Contact & Legal */}
              <div>
                <h4 className="text-cyan-300 font-semibold mb-4">Legal</h4>
                <ul className="space-y-2">
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    Privacy Policy
                  </li>
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    Terms of Service
                  </li>
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    Disclaimer
                  </li>
                  <li className="text-gray-400 text-sm hover:text-cyan-300 transition-colors cursor-pointer">
                    Contact Us
                  </li>
                </ul>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-cyan-500/10 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                <p className="text-gray-500 text-sm">
                  © 2026 BioPredictor. All rights reserved. For educational and research purposes.
                </p>
                <div className="flex gap-4 mt-4 md:mt-0">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-cyan-300 transition-colors text-sm"
                  >
                    Twitter
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-cyan-300 transition-colors text-sm"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-cyan-300 transition-colors text-sm"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
