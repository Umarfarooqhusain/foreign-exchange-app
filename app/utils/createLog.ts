import { ConversionLog } from "@/app/types/log";

export function createLog(
  from: string,
  to: string,
  sendAmount: number,
  receiveAmount: number,
): ConversionLog {
  return {
    id: crypto.randomUUID(),
    from,
    to,
    sendAmount,
    receiveAmount,
    date: new Date().toISOString(),
  };
}
