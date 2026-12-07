import { type AppType } from "next/app";
import { Geist, Geist_Mono } from "next/font/google";

import { api } from "~/utils/api";

import "~/styles/globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} ${geistSans.className}`}
    >
      <Component {...pageProps} />
    </div>
  );
};

export default api.withTRPC(MyApp);
