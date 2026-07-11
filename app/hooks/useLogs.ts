"use client";

import useLocalStorage from "@/app/hooks/useLocalStorage";
import { ConversionLog } from "@/app/types/log";

export default function useLogs() {
  const [logs, setLogs] = useLocalStorage<ConversionLog[]>("fx-logs", []);

  const addLog = (log: ConversionLog) => {
    const latest = logs[0];

    if (
      latest &&
      latest.from === log.from &&
      latest.to === log.to &&
      latest.sendAmount === log.sendAmount &&
      latest.receiveAmount === log.receiveAmount
    ) {
      return;
    }

    setLogs([log, ...logs]);
  };

  const deleteLog = (id: string) => {
    setLogs(logs.filter((log) => log.id !== id));
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return {
    logs,
    addLog,
    deleteLog,
    clearLogs,
  };
}
