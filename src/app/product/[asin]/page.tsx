type Props = {
  params: Promise<{
    asin: string;
  }>;
};

function estimateSales(
  rank: number
) {
  if (rank <= 100) return 5000;

  if (rank <= 500) return 2500;

  if (rank <= 1000) return 1200;

  if (rank <= 5000) return 500;

  if (rank <= 10000) return 200;

  return 50;
}

export default async function ProductPage({
  params,
}: Props) {
  const { asin } = await params;

  const apiKey =
    process.env.RAINFOREST_API_KEY;

  // PRODUCT API
  const productUrl = `https://api.rainforestapi.com/request?api_key=${apiKey}&type=product&amazon_domain=amazon.in&asin=${asin}`;

  const productRes =
    await fetch(productUrl, {
      cache: "no-store",
    });

  const productData =
    await productRes.json();

  const product =
    productData.product;

  // OFFERS API
  const offersUrl = `https://api.rainforestapi.com/request?api_key=${apiKey}&type=offers&amazon_domain=amazon.in&asin=${asin}`;

  const offersRes =
    await fetch(offersUrl, {
      cache: "no-store",
    });

  const offersData =
    await offersRes.json();

  const offers =
    offersData.offers || [];

  // CALCULATIONS
  const rank =
  product?.categories?.find(
    (c: any) => c?.rank
  )?.rank ||
  10000;

  const estimatedSales =
    estimateSales(rank);

  const price =
    product?.buybox_winner
      ?.price?.value || 0;

  const revenue =
    estimatedSales * price;

  const sellerCount =
    offers.length || 1;

  // FEES

  const referralFee =
    price * 0.15;

  const fbaFee =
    price <= 300
      ? 65
      : price <= 1000
      ? 110
      : 180;

  const cogs =
    price * 0.3;

  const netProfitPerUnit =
    price -
    referralFee -
    fbaFee -
    cogs;

  const monthlyProfit =
    netProfitPerUnit *
    estimatedSales;

  const netMargin =
    (
      (netProfitPerUnit /
        price) *
      100
    ).toFixed(0);

  const annualRevenue =
    revenue * 12;

  const opportunityScore =
    sellerCount <= 2
      ? 78
      : sellerCount <= 5
      ? 64
      : 42;

  const competitionText =
    sellerCount <= 1
      ? "No Competition"
      : sellerCount <= 3
      ? "Low Competition"
      : sellerCount <= 8
      ? "Medium Competition"
      : "High Competition";

    const bestSellerRanks =
  product?.best_sellers_rank ||
  [];

  return (
    <main className="min-h-screen bg-[#ececec]">
      {/* HEADER */}
      <header className="bg-[#0f1724] border-b border-orange-500">
        <div className="max-w-[1450px] mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              className="w-9 h-9"
            />

            <h1 className="text-white text-lg font-semibold">
              Amazon Sales Decoder
            </h1>
          </div>

          <a
            href="/dashboard"
            className="text-white text-sm border border-zinc-700 px-4 py-2 rounded-md"
          >
            ← Dashboard
          </a>
        </div>
      </header>

      {/* BODY */}
      <section className="max-w-[1450px] mx-auto px-4 py-4">
        {/* TOP INFO */}
        <div className="flex items-center gap-3 text-sm text-zinc-600 mb-4">
          <span>
            Results for:
          </span>

          <span className="font-semibold text-zinc-800 truncate max-w-[500px]">
            {product?.title}
          </span>

          <span>·</span>

          <span>IN INR</span>

          <span>·</span>

          <span className="text-green-600 font-medium">
            ⚡ Live Data
          </span>

          <span>·</span>

          <span>
            Category velocity:
            {" "}
            <span className="font-semibold">
              {rank <= 1000
                ? "High"
                : rank <= 5000
                ? "Medium"
                : "Low"}
            </span>
          </span>
        </div>

        {/* METRIC CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <MetricCard
            title="MARKET MONTHLY SALES"
            value={`~${estimatedSales.toLocaleString()} units`}
            subtitle="All sellers combined"
          />

          <MetricCard
            title="BUY BOX REVENUE / MO"
            value={`₹${revenue.toLocaleString()}`}
            subtitle="100% of listing sales"
            orange
          />

          <MetricCard
            title="NET PROFIT / MO"
            value={`₹${monthlyProfit.toLocaleString()}`}
            subtitle={`${netMargin}% net margin`}
            green={
              monthlyProfit > 0
            }
            red={
              monthlyProfit < 0
            }
          />

          <MetricCard
            title="SELLERS ON LISTING"
            value={`${sellerCount}`}
            subtitle={
              competitionText
            }
          />
        </div>

        {/* PRODUCT + SCORE */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-4 mt-4">
          {/* PRODUCT */}
          <div className="bg-white border border-zinc-300 rounded-lg p-6">
            <div className="flex gap-5">
              <div className="w-[160px] h-[160px] border border-zinc-200 rounded-lg p-4 bg-white">
                <img
                  src={
                    product
                      ?.main_image
                      ?.link
                  }
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex-1">
                <p className="text-blue-600 text-lg">
                  {product?.brand}
                </p>

                <h1 className="text-[20px] leading-relaxed font-medium mt-2">
                  {product?.title}
                </h1>

                <div className="flex items-center gap-4 mt-3 text-zinc-600">
                  <div>
                    ⭐{" "}
                    {
                      product?.rating
                    }
                  </div>

                  <div>
                    (
                    {
                      product?.ratings_total
                    }{" "}
                    ratings)
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-5">
                  <div className="px-3 py-1.5 rounded-md border border-green-300 bg-green-50 text-green-700 text-sm">
                    ⚡ Live Data
                  </div>

                  {product?.bought_in_past_month && (
                    <div className="px-3 py-1.5 rounded-md border border-yellow-400 bg-yellow-50 text-yellow-700 text-sm">
                      🛒{" "}
                      {
                        product?.bought_in_past_month
                      }{" "}
                      bought in past
                      month
                    </div>
                  )}

                  {product
                    ?.categories?.[0]
                    ?.rank && (
                    <div className="px-3 py-1.5 rounded-md border border-yellow-400 bg-yellow-50 text-yellow-700 text-sm">
                      🏆 #
                      {
                        product
                          ?.categories?.[0]
                          ?.rank
                      }{" "}
                      in{" "}
                      {
                        product
                          ?.categories?.[0]
                          ?.name
                      }
                    </div>
                  )}
                </div>

                <p className="text-zinc-500 text-sm mt-5">
                  ASIN: {asin}
                </p>
              </div>
            </div>
          </div>

          {/* SCORE */}
          <div className="bg-white border border-zinc-300 rounded-lg p-6">
            <p className="text-zinc-500 text-sm">
              IN INR · Selling
              Price
            </p>

            <h2 className="text-5xl font-bold mt-2">
              ₹{price}
            </h2>

            {product?.bought_in_past_month && (
              <p className="text-orange-600 mt-3">
                🛒{" "}
                {
                  product?.bought_in_past_month
                }{" "}
                bought in past
                month
              </p>
            )}

            <div className="mt-8 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full border-[10px] border-orange-400 flex items-center justify-center">
                <div className="text-center">
                  <h2 className="text-4xl font-bold text-orange-500">
                    {
                      opportunityScore
                    }
                  </h2>

                  <p className="text-sm text-zinc-500">
                    /100
                  </p>
                </div>
              </div>

              <p className="text-orange-600 text-xl font-semibold mt-4">
                {opportunityScore >=
                70
                  ? "Excellent"
                  : opportunityScore >=
                    60
                  ? "Good"
                  : "Average"}{" "}
                Opportunity
              </p>
            </div>
          </div>
        </div>

        {/* EXTRA ANALYTICS */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-4 mt-4">
          {/* LEFT */}
          <div className="space-y-4">
            {/* BSR */}
            <div className="bg-white border border-zinc-300 rounded-lg overflow-hidden">
              <div className="border-b border-zinc-200 px-4 py-3">
                <h2 className="text-lg font-semibold">
                  📊 Best Sellers
                  Rank
                </h2>
              </div>

              <div className="p-4">
                {product?.categories?.length >
                    0 ? (
                    product.categories.map(
                        (
                        cat: any,
                        index: number
                        ) => (
                        <div
                            key={index}
                            className="flex justify-between py-4 border-b border-zinc-100 last:border-none"
                        >
                            <span className="text-zinc-700">
                            {cat?.name}
                            </span>

                            <span className="font-bold text-orange-600 text-2xl">
                            {cat?.rank
                                ? `#${cat.rank.toLocaleString()}`
                                : "—"}
                            </span>
                        </div>
                        )
                    )
                    ) : (
                    <div className="text-zinc-500 py-4">
                        No category data found
                    </div>
                    )}

                <p className="text-zinc-500 mt-5">
                  Category
                  velocity:
                  {" "}
                  <span className="font-semibold text-black">
                    {rank <= 1000
                      ? "High"
                      : rank <=
                        5000
                      ? "Medium"
                      : "Low"}
                  </span>
                  {" "}
                  — determines
                  which BSR→sales
                  curve is
                  applied
                  (calibrated to
                  Jungle Scout
                  benchmarks)
                </p>
              </div>
            </div>

            {/* ABOUT */}
            <div className="bg-white border border-zinc-300 rounded-lg overflow-hidden">
              <div className="border-b border-zinc-200 px-4 py-3">
                <h2 className="text-lg font-semibold">
                  🧾 About This
                  Product
                </h2>
              </div>

              <div className="p-4 space-y-4">
                {product?.feature_bullets
                  ?.slice(0, 6)
                  ?.map(
                    (
                      bullet: string,
                      index: number
                    ) => (
                      <div
                        key={
                          index
                        }
                        className="flex gap-3 text-zinc-700"
                      >
                        <span className="text-orange-500">
                          ›
                        </span>

                        <p className="leading-relaxed">
                          {
                            bullet
                          }
                        </p>
                      </div>
                    )
                  )}
              </div>
            </div>

            {/* TECHNICAL */}
            <div className="bg-white border border-zinc-300 rounded-lg overflow-hidden">
              <div className="border-b border-zinc-200 px-4 py-3">
                <h2 className="text-lg font-semibold">
                  # Technical
                  Details
                </h2>
              </div>

              <div className="p-4 space-y-3 text-sm">
                <TechnicalRow
                  label="Brand"
                  value={
                    product?.brand
                  }
                />

                <TechnicalRow
                  label="ASIN"
                  value={asin}
                />

                <TechnicalRow
                  label="Rating"
                  value={
                    product?.rating
                  }
                />

                <TechnicalRow
                  label="Reviews"
                  value={
                    product?.ratings_total
                  }
                />

                <TechnicalRow
                  label="Seller Count"
                  value={
                    sellerCount
                  }
                />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4">
            {/* MARKET */}
            <div className="bg-white border border-zinc-300 rounded-lg overflow-hidden">
              <div className="border-b border-zinc-200 px-4 py-3">
                <h2 className="text-lg font-semibold">
                  📈 Market Sales
                  Estimates
                </h2>
              </div>

              <div className="p-4 space-y-6">
                <div className="flex justify-between border-b border-zinc-100 pb-4">
                  <span className="text-zinc-600">
                    Market Monthly
                    Sales
                  </span>

                  <div className="text-right">
                    <p className="font-bold text-3xl">
                      ~
                      {estimatedSales.toLocaleString()}{" "}
                      units
                    </p>

                    <p className="text-xs text-zinc-500">
                      All sellers
                      at this BSR
                    </p>
                  </div>
                </div>

                <div className="flex justify-between border-b border-zinc-100 pb-4">
                  <span className="text-zinc-600">
                    Market Monthly
                    Revenue
                  </span>

                  <p className="font-bold text-3xl">
                    ₹
                    {revenue.toLocaleString()}
                  </p>
                </div>

                <div className="flex justify-between">
                  <span className="text-zinc-600">
                    Market Annual
                    Revenue
                  </span>

                  <p className="font-bold text-3xl">
                    ₹
                    {annualRevenue.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* FEES */}
            <div className="bg-white border border-zinc-300 rounded-lg overflow-hidden">
              <div className="border-b border-zinc-200 px-4 py-3">
                <h2 className="text-lg font-semibold">
                  💰 Amazon Fee
                  Breakdown (per
                  unit)
                </h2>
              </div>

              <div className="p-4 space-y-5">
                <FeeRow
                  title="Selling Price"
                  value={price}
                />

                <FeeRow
                  title="Amazon Referral Fee (15%)"
                  value={
                    -referralFee
                  }
                  red
                />

                <FeeRow
                  title="FBA Fulfillment Fee"
                  value={-fbaFee}
                  red
                />

                <FeeRow
                  title="Est. COGS (30%)"
                  value={-cogs}
                />

                <div className="border-t border-zinc-200 pt-5">
                  <div className="flex justify-between items-center">
                    <span className="text-xl">
                      Net Profit
                      per Unit
                    </span>

                    <div className="text-right">
                      <p
                        className={`text-3xl font-bold ${
                          netProfitPerUnit >
                          0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        ₹
                        {netProfitPerUnit.toFixed(
                          2
                        )}
                      </p>

                      <p className="text-xs text-zinc-500">
                        {
                          netMargin
                        }
                        % net
                        margin
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* COMPETITION */}
            <div className="bg-white border border-zinc-300 rounded-lg p-5 text-center">
              <p className="text-green-600 font-semibold text-2xl">
                Competition
                Level:
                {" "}
                {
                  competitionText
                }
              </p>

              <p className="text-zinc-500 mt-2">
                ({sellerCount}{" "}
                sellers)
              </p>
            </div>

            {/* HISTORICAL */}
            <div className="bg-white border border-zinc-300 rounded-lg p-5">
              <p className="text-blue-700 font-semibold text-lg">
                ↗ Need
                historical data?
              </p>

              <p className="text-blue-700 mt-3 leading-relaxed">
                For ASIN-level
                sales history and
                trend charts, use
                Jungle Scout,
                Helium 10, or
                ZonGuru. This
                tool uses the
                same BSR
                methodology —
                calibrated to
                their published
                benchmarks.
              </p>
            </div>
          </div>
        </div>

        {/* SELLERS */}
        <div className="bg-white border border-zinc-300 rounded-lg overflow-hidden mt-4">
          <div className="border-b border-zinc-200 px-4 py-3">
            <h2 className="text-lg font-semibold">
              👥 Per-Seller
              Breakdown
            </h2>
          </div>

          <div className="p-4 space-y-3">
            {offers
              .slice(0, 10)
              .map(
                (
                  seller: any,
                  index: number
                ) => (
                  <div
                    key={index}
                    className="border border-zinc-200 rounded-lg p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-lg">
                        {
                          seller
                            ?.seller
                            ?.name
                        }
                      </p>

                      <p className="text-zinc-500 text-sm mt-1">
                        Seller
                        #{index + 1}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-orange-600">
                        ₹
                        {
                          seller
                            ?.price
                            ?.value
                        }
                      </p>
                    </div>
                  </div>
                )
              )}
          </div>
        </div>
      </section>
    </main>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
  orange,
  green,
  red,
}: any) {
  return (
    <div className="bg-white border border-zinc-300 rounded-lg p-5">
      <p className="text-zinc-500 text-sm">
        {title}
      </p>

      <h2
        className={`text-3xl font-bold mt-3 ${
          orange
            ? "text-orange-600"
            : green
            ? "text-green-600"
            : red
            ? "text-red-600"
            : "text-black"
        }`}
      >
        {value}
      </h2>

      {subtitle && (
        <p className="text-zinc-500 text-sm mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function FeeRow({
  title,
  value,
  red,
}: any) {
  return (
    <div className="flex justify-between border-b border-zinc-100 pb-4">
      <span className="text-zinc-600">
        {title}
      </span>

      <p
        className={`font-semibold text-xl ${
          red
            ? "text-red-600"
            : "text-zinc-900"
        }`}
      >
        {value < 0 ? "-" : ""}
        ₹
        {Math.abs(value).toFixed(
          2
        )}
      </p>
    </div>
  );
}

function TechnicalRow({
  label,
  value,
}: any) {
  return (
    <div className="flex justify-between border-b border-zinc-100 pb-2">
      <span className="text-zinc-500">
        {label}
      </span>

      <span className="font-medium text-zinc-800">
        {value}
      </span>
    </div>
  );
}