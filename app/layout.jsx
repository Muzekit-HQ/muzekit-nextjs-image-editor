import Rail from "@/components/rail";
import "./globals.css";

export const metadata = {
  title: "Next.js Image Editor | Muzekit starter",
  description: "A Next.js App Router app with the Muzekit image and video editor on its editor page.",
};

// Your app around every page: a narrow rail of icons, and the page beside it.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <Rail />
          <div className="page">{children}</div>
        </div>
      </body>
    </html>
  );
}
