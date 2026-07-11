export function calculateAmount(amount: string, rate: number | null) {
  if (!rate) return "0.00";

  const value = Number(amount) * rate;

  return value.toFixed(2);
}
