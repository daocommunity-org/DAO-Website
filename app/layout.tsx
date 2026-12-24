import "./globals.css";
import "./community.css";
export const metadata = {
  title: "The DAO Community at VIT Chennai",
  description:
    "The DAO Community is VIT Chennai’s Web3 club. Find workshops, photos, beginner guides and details about DeFy, our annual hackathon.",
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
