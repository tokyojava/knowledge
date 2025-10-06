import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function serverSideError(error: any) {
  console.error(error);
}

export function serverSideLog(...args: any) {
  console.log(...args);
}