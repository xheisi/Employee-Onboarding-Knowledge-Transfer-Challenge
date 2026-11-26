// Root layout. Wraps every page. Only global things go here (fonts, metadata, globals.css).
import "./globals.css";

export const metadata = {
  title: "Onboarding Control Center",
  description: "Employee onboarding & knowledge transfer hackathon prototype",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
