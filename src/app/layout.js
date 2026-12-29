import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { ToastContainer } from "react-toastify";

export const metadata = {
  title: "Kulture Event Center",
  description:
    "Kulture Event Center is a premier event space in the heart of downtown Marietta, GA. We offer a variety of event spaces for weddings, corporate events, and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <ToastContainer position="top-right" autoClose={3000} />
        <Navbar />
        <main>{children}</main>
        <Footer />

        {/* Tawk.to live chat */}
        <Script
          src="https://embed.tawk.to/66439ce79a809f19fb30e271/1hts1pq70"
          strategy="afterInteractive" // Load script after hydration
          charSet="UTF-8"
          crossOrigin="*"
        />
      </body>
    </html>
  );
}
