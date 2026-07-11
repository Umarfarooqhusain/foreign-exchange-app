"use client";

import { useState } from "react";
import { Currency } from "@/app/types/currency";

const USD: Currency = {
  code: "USD",
  name: "US Dollar",
  flag: "🇺🇸",
};

const EUR: Currency = {
  code: "EUR",
  name: "Euro",
  flag: "🇪🇺",
};

export default function useConverter() {
  const [amount, setAmount] = useState("100");

  const [sendCurrency, setSendCurrency] = useState<Currency>(USD);

  const [receiveCurrency, setReceiveCurrency] = useState<Currency>(EUR);

  const swapCurrencies = () => {
    setSendCurrency(receiveCurrency);
    setReceiveCurrency(sendCurrency);
  };

  return {
    amount,
    setAmount,

    sendCurrency,
    setSendCurrency,

    receiveCurrency,
    setReceiveCurrency,

    swapCurrencies,
  };
}
