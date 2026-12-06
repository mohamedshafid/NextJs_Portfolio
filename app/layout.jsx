import "./globals.css";
import { SITE_URL } from "./site-config";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "M770Axb4KgEa1ZHGV6ql5UqUE89zqjA8oflrS6ZwXy0",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
