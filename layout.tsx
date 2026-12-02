import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"McLee Global | Experience Engine", description:"The shared digital experience foundation for McLee Global." };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}