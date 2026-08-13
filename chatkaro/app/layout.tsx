
import { type Metadata } from "next";
import StoreProvider from "./StoreProvider"
import "./globals.css";

export const metadata: Metadata = {
  title: "Chatkaro",
  description: "Connect and chat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  console.log("app layout")
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
