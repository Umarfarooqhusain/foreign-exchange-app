import { Currency } from "@/app/types/currency";

const popularCodes = ["USD", "EUR", "GBP", "JPY"];

export function groupCurrencies(currencies: Currency[]) {
  return {
    popular: currencies.filter((currency) =>
      popularCodes.includes(currency.code),
    ),

    others: currencies.filter(
      (currency) => !popularCodes.includes(currency.code),
    ),
  };
}
