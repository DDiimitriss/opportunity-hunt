import localFont from "next/font/local";

export const archivo = localFont({
  src: "../app/fonts/archivo-latin-wght-normal.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-archivo",
  display: "swap",
});

export const jetbrains = localFont({
  src: "../app/fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "400 500",
  style: "normal",
  variable: "--font-jetbrains",
  display: "swap",
});
