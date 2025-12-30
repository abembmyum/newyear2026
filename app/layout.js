// app/layout.js
import "./globals.css";

export const metadata = {
  title: "New Year 2026 Celebration",
  description: "Premium cinematic gold New Year experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-gold overflow-hidden">
        {children}
      </body>
    </html>
  );
}
