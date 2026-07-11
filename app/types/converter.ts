import { Currency } from "./currency";

export type ConverterData = {
  amount: string;
  setAmount: (value: string) => void;

  sendCurrency: Currency;
  setSendCurrency: (currency: Currency) => void;

  receiveCurrency: Currency;
  setReceiveCurrency: (currency: Currency) => void;

  swapCurrencies: () => void;
};
