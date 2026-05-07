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

function getCompetitionLevel(
  sellers: number
) {
  if (sellers <= 2)
    return "Low";

  if (sellers <= 5)
    return "Medium";

  return "High";
}

function getOpportunityScore(
  sellers: number,
  rank: number
) {
  let score = 50;

  // seller factor
  if (sellers <= 2)
    score += 20;
  else if (sellers <= 5)
    score += 10;
  else score -= 10;

  // rank factor
  if (rank <= 1000)
    score += 20;
  else if (rank <= 5000)
    score += 10;

  return Math.min(score, 100);
}

function getOpportunityLabel(
  score: number
) {
  if (score >= 75)
    return "Excellent";

  if (score >= 60)
    return "Good";

  if (score >= 40)
    return "Average";

  return "Poor";
}

export async function POST(
  req: Request
) {
  try {
    const body = await req.json();

    const asin = body.asin;

    const rainforestKey =
      process.env
        .RAINFOREST_API_KEY;

    // PRODUCT API
    const productUrl = `https://api.rainforestapi.com/request?api_key=${rainforestKey}&type=product&amazon_domain=amazon.in&asin=${asin}`;

    const productRes =
      await fetch(productUrl, {
        cache: "no-store",
      });

    const productData =
      await productRes.json();

    const product =
      productData.product;

    // OFFERS API
    const offersUrl = `https://api.rainforestapi.com/request?api_key=${rainforestKey}&type=offers&amazon_domain=amazon.in&asin=${asin}`;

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
      product?.categories?.[0]
        ?.rank || 10000;

    const estimatedSales =
      estimateSales(rank);

    const price =
      product?.buybox_winner
        ?.price?.value || 0;

    const estimatedMonthlyRevenue =
      estimatedSales * price;

    const amazonFee =
      estimatedMonthlyRevenue *
      0.18;

    const fbaFee =
      estimatedMonthlyRevenue *
      0.12;

    const estimatedMonthlyProfit =
      estimatedMonthlyRevenue -
      amazonFee -
      fbaFee;

    const sellerCountEstimate =
      offers.length || 1;

    const competitionLevel =
      getCompetitionLevel(
        sellerCountEstimate
      );

    const opportunityScore =
      getOpportunityScore(
        sellerCountEstimate,
        rank
      );

    const opportunityLabel =
      getOpportunityLabel(
        opportunityScore
      );

    const ai = {
      estimatedMonthlySales:
        Math.floor(
          estimatedSales
        ),

      estimatedMonthlyRevenue:
        Math.floor(
          estimatedMonthlyRevenue
        ),

      estimatedMonthlyProfit:
        Math.floor(
          estimatedMonthlyProfit
        ),

      competitionLevel,

      opportunityScore,

      opportunityLabel,

      marketSaturation:
        competitionLevel,

      sellerCountEstimate,
    };

    return Response.json({
      success: true,

      product,

      offers,

      ai,
    });
  } catch (error) {
    console.log(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}