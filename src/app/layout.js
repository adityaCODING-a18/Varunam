import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Varunam for Victory",
  description:
    "Varunam is a leading coaching institute in Jehanabad, Bihar, helping students from Class 6 to 12 excel in boards and competitive exams with expert faculty, innovative teaching methods, and personal attention.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
