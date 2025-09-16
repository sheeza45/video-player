export const metadata = {
  title: "Video Player",
  description: "Custom video player app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-indigo-600 p-4 text-white font-bold text-xl">
          Video Player 🎬
        </nav>
        <main className="max-w-3xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
