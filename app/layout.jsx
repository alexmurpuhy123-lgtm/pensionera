import "./globals.css";

export const metadata = {
  title: "Приглашение на презентацию",
  description: "Польза старшего поколения в современном обществе"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
