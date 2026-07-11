"use client";

import { useState } from "react";

import Card from "@/app/components/ui/Card";
import AmountInput from "./AmountInput";
import CurrencyButton from "./CurrencyButton";
import CurrencyPicker from "./CurrencyPicker";
import SwapButton from "./SwapButton";

import useRates from "@/app/hooks/useRates";
import useFavorites from "@/app/hooks/useFavorites";
import useLogs from "@/app/hooks/useLogs";

import { createLog } from "@/app/utils/createLog";
import { calculateAmount } from "@/app/utils/calculateAmount";

import { Currency } from "@/app/types/currency";
import { ConverterData } from "@/app/types/converter";
import Image from "next/image";
import star from "../../../public/images/icon-star.svg";
type Props = {
  converter: ConverterData;
};

export default function Converter({ converter }: Props) {
  const {
    amount,
    setAmount,
    sendCurrency,
    setSendCurrency,
    receiveCurrency,
    setReceiveCurrency,
    swapCurrencies,
  } = converter;

  const { addFavorite } = useFavorites();
  const { addLog } = useLogs();

  const { rate, loading, error } = useRates(
    sendCurrency.code,
    receiveCurrency.code,
  );

  const [openPicker, setOpenPicker] = useState<"send" | "receive" | null>(null);

  const handleSelectCurrency = (currency: Currency) => {
    if (openPicker === "send") {
      setSendCurrency(currency);
    }

    if (openPicker === "receive") {
      setReceiveCurrency(currency);
    }

    setOpenPicker(null);
  };

  const handleFavorite = () => {
    addFavorite(sendCurrency.code, receiveCurrency.code);
  };

  const handleLog = () => {
    if (!rate) return;

    addLog(
      createLog(
        sendCurrency.code,
        receiveCurrency.code,
        Number(amount),
        Number(calculateAmount(amount, rate)),
      ),
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      <h1 className="text-[20px] text-neutral-50 font-medium pb-3">
        CHECK THE RATE
      </h1>
      <Card className="relative rounded-[28px] bg-neutral-500 p-5 md:p-8 ">
        <div
          className="
            space-y-5
            md:grid
            md:grid-cols-[1fr_auto_1fr]
            md:items-center
            md:gap-6
            md:space-y-0
          "
        >
          <div
            className="rounded-[20px] border 
            border-neutral-500
            bg-neutral-600 p-5 
              md:h-[117px]
              md:flex
              md:flex-col
              md:justify-between"
          >
            <p className="text-[14px] uppercase tracking-[2px] text-neutral-100">
              Send
            </p>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex-1">
                <AmountInput value={amount} onChange={setAmount} />
              </div>

              <CurrencyButton
                currency={sendCurrency}
                onClick={() => setOpenPicker("send")}
              />
            </div>
          </div>

          {/* SWAP */}

          <div className="flex justify-center md:self-center">
            <SwapButton onClick={swapCurrencies} />
          </div>

          {/* RECEIVE CARD */}

          <div
            className="rounded-[20px] border border-neutral-500 bg-neutral-600 p-5  md:h-[117px]
              md:flex
              md:flex-col
              md:justify-between"
          >
            <p className="text-[14px] uppercase tracking-[2px] text-neutral-100">
              Receive
            </p>

            <div className="mt-5 flex justify-between items-center gap-4">
              <h2 className="text-[32px] font-bold leading-none tracking-[-2px] text-lime-400">
                {loading ? "..." : calculateAmount(amount, rate)}
              </h2>

              <CurrencyButton
                currency={receiveCurrency}
                onClick={() => setOpenPicker("receive")}
              />
            </div>
          </div>

          {/* ERROR */}

          {error && <p className="text-sm text-red-500">{error}</p>}

          {/* Divider */}

          <div
            className="border-t border-dashed
              border-neutral-500 
                pt-5 md:col-span-3 
                md:flex 
                md:justify-between 
                md:items-center"
          >
            {rate && (
              <p className="text-center text-[10px] tracking-[1px] text-neutral-50">
                1 {sendCurrency.code} = {rate} {receiveCurrency.code}
              </p>
            )}
            <div>
              <div
                className=" mt-5
                flex
                px-4
                justify-end
                gap-3
                "
              >
                <button
                  onClick={handleFavorite}
                  className="
                    flex-1
                    rounded-xl
                    bg-lime-400
                    py-3
                    px-4
                    text-[12px]
                    font-medium
                    uppercase
                    tracking-[1px]
                    text-neutral-900
                    transition
                    hover:opacity-90
                  "
                >
                  <div className="flex justify-center gap-1.5 items-center">
                    <Image
                      src={star}
                      alt="Swap currencies"
                      width={12}
                      height={12}
                    />
                    <span>Favorited</span>
                  </div>
                </button>

                <button
                  onClick={handleLog}
                  className="
                      flex-1
                      rounded-xl
                      border
                      border-lime-400
                      py-3
                      px-3
                      text-[12px]
                      uppercase
                      text-white
                      transition
                      whitespace-nowrap
                      hover:bg-lime-400
                      hover:text-black
                    "
                >
                  Log Conversion
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Currency Picker */}

        {openPicker && (
          <div className="absolute right-4 top-4 z-30 w-full max-w-md">
            <CurrencyPicker
              selected={openPicker === "send" ? sendCurrency : receiveCurrency}
              exclude={
                openPicker === "send" ? receiveCurrency.code : sendCurrency.code
              }
              onSelect={handleSelectCurrency}
            />
          </div>
        )}
      </Card>
    </div>
  );
}
