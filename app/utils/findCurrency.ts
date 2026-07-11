import { currencies } from "@/app/data/currencies";
import { Currency } from "@/app/types/currency";

export function findCurrency(code: string): Currency | undefined {
  return currencies.find((currency) => currency.code === code);
}
