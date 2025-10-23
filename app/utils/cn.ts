// src/utils/cn.ts
import { clsx, ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// combines clsx logic + tailwind-merge to handle Tailwind conflicts correctly
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
