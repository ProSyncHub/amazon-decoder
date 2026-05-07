"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [accepted, setAccepted] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  async function handleLogin() {
    if (!accepted) {
      alert(
        "Please accept the disclaimer first."
      );

      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "/api/login",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        router.push("/dashboard");
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#e7e7e7] flex flex-col">
      {/* NAVBAR */}
      <header className="bg-[#0d1624] border-b-2 border-orange-500 px-6 py-3 flex items-center">
        <div className="flex items-center gap-3">
          {/* LOGO */}
          <div className="w-10 h-10 bg-black rounded-sm overflow-hidden">
            <img
              src="/logo.png"
              alt="logo"
              className="object-cover"
            />
          </div>

          <div className="h-6 w-[1px] bg-zinc-700" />

          <h1 className="text-white text-xl font-bold">
            Amazon Sales Decoder
          </h1>
        </div>
      </header>

      {/* CENTER */}
      <section className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[520px] bg-white rounded-md shadow-lg overflow-hidden">
          {/* TOP */}
          <div className="bg-[#1d2a3d] border-b-2 border-orange-500 px-8 py-8 flex flex-col items-center">
            <div className="w-16 h-16 bg-black rounded-sm overflow-hidden mb-4">
              <img
                src="/logo.png"
                alt="logo"
                className="object-cover"
              />
            </div>

            <h2 className="text-white text-3xl font-bold text-center">
              Amazon Sales Decoder
            </h2>

            <p className="text-zinc-400 text-sm mt-2 text-center">
              by ProSync InfoTech ·
              Ecommerce Solutions
            </p>
          </div>

          {/* BODY */}
          <div className="p-8">
            {/* AUTH */}
            <div className="flex items-center gap-2 text-zinc-500 mb-5 text-sm">
              <span>🔒</span>

              <p>
                Authorized access
                only
              </p>
            </div>

            {/* EMAIL */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2 text-zinc-800">
                Email Address
              </label>

              <input
                type="email"
                placeholder="your@company.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full border border-zinc-300 rounded-md px-4 py-3 text-sm text-black placeholder:text-zinc-400 bg-white outline-none focus:border-orange-500"
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2 text-zinc-800">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="w-full border border-zinc-300 rounded-md px-4 py-3 text-sm text-black placeholder:text-zinc-400 bg-white outline-none focus:border-orange-500"
              />
            </div>

            {/* DISCLAIMER */}
            <div className="border border-orange-200 bg-orange-50 rounded-md p-5 mb-6">
              <h3 className="text-orange-700 font-bold text-lg mb-3">
                ⚠ Research Use
                Disclaimer
              </h3>

              <div className="space-y-2 text-orange-800 text-sm leading-relaxed">
                <p>
                  This tool is for
                  research and
                  educational
                  purposes only.
                </p>

                <p>
                  Data extracted
                  must not be used
                  for commercial
                  scraping or
                  violating
                  Amazon's Terms of
                  Service.
                </p>

                <p>
                  ProSync InfoTech
                  assumes no
                  liability for
                  misuse.
                </p>
              </div>

              {/* CHECKBOX */}
              <label className="flex items-start gap-3 mt-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) =>
                    setAccepted(
                      e.target.checked
                    )
                  }
                  className="mt-1 w-4 h-4"
                />

                <span className="text-zinc-700 text-xs leading-relaxed">
                  I acknowledge
                  this tool is for
                  research purposes
                  only and accept
                  the terms above.
                </span>
              </label>
            </div>

            {/* BUTTON */}
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 transition text-black font-semibold text-sm py-3 rounded-md"
            >
              {loading
                ? "Signing In..."
                : "Sign In & Access Tool →"}
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#162235] border-t border-zinc-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-zinc-400 text-xs">
          <p>
            ⚠ Disclaimer: Sales
            estimates are based on
            marketplace data and
            BSR-calibrated curves.
            Results are estimates,
            not guaranteed seller
            figures.
          </p>

          <p>
            © 2026 ProSync
            InfoTech · Research Use
            Only
          </p>
        </div>
      </footer>
    </main>
  );
}