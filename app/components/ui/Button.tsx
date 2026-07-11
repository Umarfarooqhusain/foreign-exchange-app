import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`
        rounded-lg
        bg-lime-400
        px-4
        py-2
        text-xs
        font-bold
        text-black
        transition
        hover:opacity-80
        focus:outline-none
        focus:ring-2
        focus:ring-lime-400
        ${className}
      `}
      {...props}
    />
  );
}
