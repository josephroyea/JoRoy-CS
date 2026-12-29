import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "JoRoy-CS | Cyber Security & Banking", description: "Interactive keynote on cyber security and the banking sector." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}
