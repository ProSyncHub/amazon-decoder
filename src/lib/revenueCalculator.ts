export function calculateRevenue(
  bsr: number,
  price: number
) {
  const estimatedMonthlySales = Math.max(
    Math.floor(1000 - bsr / 100),
    10
  );

  const estimatedRevenue =
    estimatedMonthlySales * price;

  return {
    estimatedMonthlySales,
    estimatedRevenue,
  };
}