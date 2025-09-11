"use client";

import { ReactNode } from "react";
import { Size } from "./size";
import { Variant } from "./variant";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  size?: Size;
  variant?: Variant;
}

export const Button = ({
  children,
  className,
  href,
  onClick,
  size = Size.MEDIUM,
  variant = Variant.PRIMARY,
}: ButtonProps) => {
  let sizeCssClasses = "";
  switch (size) {
    case Size.SMALL:
      sizeCssClasses = "px-4 py-1 rounded shadow";
      break;
    case Size.MEDIUM:
      sizeCssClasses = "px-6 py-1.5 rounded-md shadow-md";
      break;
    case Size.LARGE:
      sizeCssClasses = "px-8 py-2 rounded-lg shadow-lg";
      break;
  }
  let variantCssClasses = "";
  switch (variant) {
    case Variant.PRIMARY:
      variantCssClasses =
        "bg-stone-300 outline-pink-600 hover:bg-pink-700 active:bg-pink-800";
      break;
    case Variant.SECONDARY:
      variantCssClasses =
        "bg-stone-400 outline-purple-600 hover:bg-purple-700 active:bg-purple-800";
      break;
    case Variant.TERTIARY:
      variantCssClasses =
        "bg-stone-500 outline-blue-600 hover:bg-blue-700 active:bg-blue-800";
      break;
  }
  const commonCssClasses =
    "flex-items-center justify-center text-gray-950 focus:outline outline-offset-2 transition-colors";
  const completedCssClasses = `${sizeCssClasses} ${variantCssClasses} ${commonCssClasses} ${className}`;
  return href ? (
    <a href={href} className={completedCssClasses}>
      {children}
    </a>
  ) : (
    <button className={completedCssClasses} onClick={onClick}>
      {children}
    </button>
  );
};
