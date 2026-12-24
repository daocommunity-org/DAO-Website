import "./globals.css";
import "./community.css";
export const metadata = {
  title: "The DAO Community — VIT Chennai",
  description:
    "Join VIT Chennai’s student-led blockchain and Web3 community. Explore learning guides, workshops and DeFy, our 24-hour hackathon.",
  icons: { icon: "/images/rtdSA8siK0ZxzxBGq3phpl4opw.png" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto">
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
