
import "./globals.css";

export const metadata = {
  title: "BloomMarket | Fresh Flowers Directly from Farmers",
  description:
    "A digital marketplace connecting flower farmers directly with buyers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
