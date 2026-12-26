import "./index.css";
import { Nunito_Sans } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={nunitoSans.variable}>
      <body className="bg-[var(--wd-black)] text-[var(--wd-white)] font-sans antialiased">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
