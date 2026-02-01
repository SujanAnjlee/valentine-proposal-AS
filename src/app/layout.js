import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
// We load the Dancing Script font here
const dancingScript = Dancing_Script({ 
  subsets: ["latin"],
  variable: '--font-dancing', // We give it a variable name to use in CSS
});

export const metadata = {
  title: "For My Valentine",
  description: "A little surprise for you",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* We add both fonts to the body class list */}
      <body className={`${inter.className} ${dancingScript.variable}`}>
        {children}
      </body>
    </html>
  );
}