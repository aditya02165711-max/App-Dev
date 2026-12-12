import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StoreProvider } from "@/components/store";
import { Sidebar } from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Relay: tech literacy for real work",
  description: "Paste a team update, get the jargon explained, and practise the conversation with Claude.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=IBM+Plex+Mono:wght@500&family=Inter:wght@400;600&display=swap" />
      </head>
      <body>
        <StoreProvider>
          <div className="app">
            <Sidebar />
            <main>{children}</main>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
