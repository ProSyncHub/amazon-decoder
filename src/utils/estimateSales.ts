export function estimateSales(
  rank: number,
  category: string
) {
  const normalized =
    category.toLowerCase();

  // category multipliers
  const multiplier =
    normalized.includes("home")
      ? 1.4
      : normalized.includes(
          "beauty"
        )
      ? 2.2
      : normalized.includes(
          "electronics"
        )
      ? 0.8
      : 1;

  let sales = 0;

  if (rank <= 100)
    sales = 5000;
  else if (rank <= 500)
    sales = 2500;
  else if (rank <= 1000)
    sales = 1200;
  else if (rank <= 5000)
    sales = 500;
  else if (rank <= 10000)
    sales = 200;
  else sales = 50;

  return Math.floor(
    sales * multiplier
  );
}