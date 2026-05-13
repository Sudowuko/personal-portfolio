import "./globals.css";

export const metadata = {
  title: "Joseph | Portfolio",
  description: "Personal portfolio showcasing work, skills, projects, and personal interests."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
