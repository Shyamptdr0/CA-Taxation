
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "@/app/(ca)/components/Navbar";
import Footer from "@/app/(ca)/components/Footer";
import WhatsAppFloat from "@/app/(ca)/components/WhatsAppFloat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
	title: "Sudhesh Bordia & Company | Tax Consultants",
	description: "Indirect taxation consultants in Indore, MP",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <Navbar/>
      <main className="min-h-[80vh]">
	      {children}
	  <WhatsAppFloat/>
	  </main>
      <Footer/>
      </body>
    </html>
  );
}
