"use client";

import useLogs from "@/app/hooks/useLogs";
import { timeAgo } from "@/app/utils/timeAgo";

export default function Logs() {
  const { logs, deleteLog, clearLogs } = useLogs();

  if (!logs.length) {
    return (
      <div
        className="
          rounded-2xl
          border
          border-neutral-600
          bg-neutral-700
          py-10
          text-center
        "
      >
        <p
          className="
            text-[12px]
            uppercase
            tracking-[1px]
            text-neutral-200
          "
        >
          Conversions you make will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        onClick={clearLogs}
        className="
          text-sm
          text-red-500
          hover:underline
        "
      >
        Clear all
      </button>

      {logs.map((log) => (
        <div
          key={log.id}
          className="
            rounded-xl
            border
            border-neutral-800
            p-4
          "
        >
          <div className="flex justify-between">
            <p className="font-semibold">
              {log.from}/{log.to}
            </p>

            <p className="text-sm text-neutral-500">{timeAgo(log.date)}</p>
          </div>

          <p className="mt-2 text-neutral-400">
            {log.sendAmount}
            {" → "}
            {log.receiveAmount}
          </p>

          <button
            onClick={() => deleteLog(log.id)}
            className="
              mt-3
              text-sm
              text-red-500
            "
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
