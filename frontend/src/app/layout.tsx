import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white">
        {children}
      </body>
    </html>
  );
}
