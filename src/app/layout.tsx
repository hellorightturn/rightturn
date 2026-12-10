import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "../context/ModalContext";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import LeadModal from "../components/LeadModal";
import WhatsAppFloatingButton from "../components/WhatsappFloatingButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-poppins",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Right Turn | Digital Marketing, Paid Ads & Content Agency",
  description:
    "A clearer direction for your brand's next move. Right Turn helps businesses grow through social media, paid advertising, and content creation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${openSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-slate-900">
        <ModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <LeadModal />
          <WhatsAppFloatingButton/>
        </ModalProvider>
      </body>
    </html>
  );
}