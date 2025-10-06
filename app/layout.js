import "./globals.css";
import { Montserrat, Raleway } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-montserrat",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-raleway",
});

export const metadata = {
  title: "Hayao Miyazaki",
  description: "Artist page with Montserrat + Raleway",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${raleway.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
