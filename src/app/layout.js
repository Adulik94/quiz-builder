import "../styles/globals.css";

import { Crimson_Text, Playfair_Display } from "next/font/google";

const crimson = Crimson_Text({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-crimson",
});

const playfair = Playfair_Display({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${crimson.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
