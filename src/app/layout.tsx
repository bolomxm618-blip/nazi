import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "NAZIS | Cheat",
  description: "NAZIS CHEAT. Acceso a tu cuenta, productos digitales y soporte.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 40,
            overflow: "hidden",
            backgroundImage:
              "radial-gradient(2px 2px at 20px 30px, rgba(255,255,255,0.55), transparent), radial-gradient(2px 2px at 90px 140px, rgba(255,255,255,0.4), transparent), radial-gradient(3px 3px at 160px 80px, rgba(255,255,255,0.35), transparent)",
            backgroundSize: "220px 220px",
            animation: "nazisSnowFall 9s linear infinite",
          }}
        />
        <style>{`@keyframes nazisSnowFall { from { background-position: 0 0, 0 0, 0 0; } to { background-position: 60px 440px, -40px 440px, 30px 440px; } }`}</style>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}