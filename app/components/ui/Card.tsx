import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`
        rounded-3xl
        border
        border-neutral-600
        bg-neutral-700
        shadow-sm
        ${className}
      `}
    >
      {children}
    </div>
  );
}
