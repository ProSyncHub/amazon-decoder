"use client";

import {
  useEffect,
  useState,
} from "react";

export default function Dashboard() {
  const [url, setUrl] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [product, setProduct] =
    useState<any>(null);

  // FETCH LOGGED IN USER
  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch(
          "/api/me"
        );

        const data =
          await res.json();

        setEmail(data.email);
      } catch (error) {
        console.log(error);
      }
    }

    fetchUser();
  }, []);

  // LOGOUT
  async function handleLogout() {
    await fetch("/api/logout", {
      method: "POST",
    });

    window.location.href = "/";
  }

  // SEARCH PRODUCT
  async function handleSearch() {
  try {
    if (!url) return;

    setLoading(true);

    const asinMatch =
      url.match(
        /\/dp\/([A-Z0-9]{10})/
      ) ||
      url.match(
        /\/product\/([A-Z0-9]{10})/
      );

    if (!asinMatch) {
      alert(
        "Invalid Amazon URL"
      );

      setLoading(false);

      return;
    }

    const asin = asinMatch[1];

    // SMALL LOADING DELAY
    // makes skeleton visible
    setTimeout(() => {
      window.location.href =
        `/product/${asin}`;
    }, 1200);
  } catch (error) {
    console.log(error);

    setLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-[#ececec] flex flex-col">
      {/* NAVBAR */}
      <header className="bg-[#0f1724] border-b border-orange-500">
        {/* TOP */}
        <div className="max-w-[1450px] mx-auto px-4 py-2 flex items-center justify-between gap-4">
          {/* LEFT */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-black rounded-sm overflow-hidden">
              <img
                src="/logo.png"
                alt="logo"
                className="object-cover"
              />
            </div>

            <div className="h-5 w-[1px] bg-zinc-700" />

            <h1 className="text-white text-lg font-semibold whitespace-nowrap">
              Amazon Sales Decoder
            </h1>
          </div>

          {/* SEARCH */}
          <div className="flex-1 max-w-3xl">
            <div className="flex overflow-hidden rounded-md border border-orange-400 bg-white">
              <input
                type="text"
                placeholder="Paste Amazon product URL (any marketplace)..."
                value={url}
                onChange={(e) =>
                    setUrl(e.target.value)
                }
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                    handleSearch();
                    }
                }}
                className="flex-1 px-4 py-2.5 text-sm outline-none text-black placeholder:text-zinc-400 bg-white"
                />

              <button
                onClick={handleSearch}
                className="bg-orange-400 hover:bg-orange-500 transition px-5 text-black text-sm"
              >
                🔍
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4 shrink-0">
            <p className="text-zinc-400 text-xs hidden md:block">
              {email}
            </p>

            <button
              onClick={handleLogout}
              className="border border-zinc-700 text-white px-3 py-2 rounded-md hover:bg-zinc-800 transition text-xs"
            >
              ↪ Logout
            </button>
          </div>
        </div>

        {/* COUNTRY BAR */}
        <div className="bg-[#182234] border-t border-zinc-800">
          <div className="max-w-[1450px] mx-auto px-4 py-1.5 flex items-center gap-4 overflow-x-auto whitespace-nowrap text-[11px] text-zinc-300">
            <span>🌐 us .com</span>
            <span>GB .co.uk</span>
            <span>DE .de</span>
            <span>FR .fr</span>
            <span>IT .it</span>
            <span>ES .es</span>
            <span>JP .co.jp</span>
            <span>IN .in</span>
            <span>CA .ca</span>
            <span>AU .com.au</span>
            <span>BR .com.br</span>
            <span>MX .com.mx</span>
            <span>SA .sa</span>
            <span>AE .ae</span>
            <span>SG .sg</span>
            <span>TR .com.tr</span>
            <span>SE .se</span>
            <span>PL .pl</span>
          </div>
        </div>
      </header>

      {/* LOADING */}
      {loading && (
        <section className="flex-1 max-w-[1450px] mx-auto w-full px-4 py-4 animate-pulse">
          <div className="text-orange-500 text-sm mb-4 font-medium">
            ⟳ Fetching live data
            from Amazon via
            Rainforest API...
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {[1, 2, 3, 4].map(
              (item) => (
                <div
                  key={item}
                  className="bg-white border border-zinc-300 rounded-lg p-5 h-[100px]"
                >
                  <div className="h-3 w-36 bg-zinc-200 rounded mb-5" />

                  <div className="h-10 w-24 bg-zinc-200 rounded" />
                </div>
              )
            )}
          </div>

          <div className="bg-white border border-zinc-300 rounded-lg h-[400px]" />
        </section>
      )}

      {/* DEFAULT DASHBOARD */}
      {!loading && !product && (
        <section className="flex-1 max-w-[1450px] mx-auto w-full px-4 py-4">
          <p className="text-zinc-600 text-sm mb-4">
            Paste any Amazon
            product URL to decode
            real market sales data,
            revenue, fees, and
            opportunity score.
          </p>

          <div className="bg-white border border-zinc-300 rounded-lg shadow-sm">
            <div className="p-5">
              <h2 className="text-2xl font-bold text-black mb-5">
                How Amazon Sales
                Decoder Works
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-zinc-200 pt-5">
                {[
                  {
                    no: "1",
                    title:
                      "Paste Amazon URL",
                    desc: "Works with amazon.com, amazon.in, amazon.co.uk and multiple marketplaces.",
                  },

                  {
                    no: "2",
                    title:
                      "Category-Aware Estimation",
                    desc: "BSR is analyzed against category-specific velocity curves.",
                  },

                  {
                    no: "3",
                    title:
                      "Per-Seller Breakdown",
                    desc: "Fee calculator estimates net profit after Amazon fees.",
                  },
                ].map((item) => (
                  <div
                    key={item.no}
                    className="flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-full bg-orange-400 flex items-center justify-center text-black font-bold text-sm shrink-0">
                      {item.no}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-black">
                        {item.title}
                      </h3>

                      <p className="text-zinc-600 text-sm mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-6">
                {[
                  "📊 Category-calibrated BSR curves",
                  "👥 Per-seller Buy Box split",
                  "💰 Amazon fee breakdown",
                  "🏆 Opportunity Score (0-100)",
                ].map((item) => (
                  <div
                    key={item}
                    className="border border-orange-200 bg-[#fff9f2] rounded-md px-4 py-3 text-orange-700 text-sm font-medium"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 bg-white border border-zinc-300 rounded-lg px-5 py-4 text-sm text-orange-700">
            ⚠ Note:
            Market-level estimates
            are based on
            BSR-calibrated curves
            and public benchmark
            data.
          </div>
        </section>
      )}

      {/* PRODUCT RESULTS */}
      {!loading && product && (
        <section className="flex-1 max-w-[1450px] mx-auto w-full px-4 py-4">
          <div className="bg-white border border-zinc-300 rounded-lg p-5">
            <div className="flex gap-6">
              <img
                src={
                  product?.product
                    ?.main_image?.link
                }
                alt="product"
                className="w-[220px] h-[220px] object-contain border border-zinc-200 rounded-lg p-3"
              />

              <div className="flex-1">
                <h2 className="text-2xl font-bold text-black leading-relaxed">
                  {
                    product?.product
                      ?.title
                  }
                </h2>

                <div className="mt-4 space-y-2 text-sm text-zinc-700">
                  <p>
                    ⭐ Rating:{" "}
                    {
                      product
                        ?.product
                        ?.rating
                    }
                  </p>

                  <p>
                    📝 Reviews:{" "}
                    {
                      product
                        ?.product
                        ?.ratings_total
                    }
                  </p>

                  <p>
                    💰 Price: ₹
                    {
                      product
                        ?.product
                        ?.buybox_winner
                        ?.price
                        ?.value
                    }
                  </p>

                  <p>
                    📦 ASIN:{" "}
                    {
                      product
                        ?.product
                        ?.asin
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-[#162235] border-t border-zinc-700 px-4 py-4">
        <div className="max-w-[1450px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-zinc-400 text-[11px]">
          <p>
            ⚠ Disclaimer: Sales
            estimates are based on
            category-calibrated
            curves aligned with
            marketplace benchmarks.
          </p>

          <div className="flex items-center gap-4">
            <p>
              © 2026 ProSync
              InfoTech
            </p>

            <p>
              Ecommerce Solutions
            </p>

            <p>
              Research Use Only
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}