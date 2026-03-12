import { Roboto_Slab } from "next/font/google";
import "./globals.css";

const myFont = Roboto_Slab({
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "My App",
  description: "Single page app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${myFont.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}