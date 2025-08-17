import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";
import Image from "next/image";
import pokebola from "../../public/pngimg.com - pokemon_logo_PNG12 (1).png";
import "./globals.css";

const roboto = Roboto_Mono({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Pokemon App",
  description: "Catch them all!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${roboto.className}`}>
        <main className="content">
          <nav className="menu">
            <section className="menuContent">
              <Image width={48} height={48}  src={pokebola} alt='logo'/>
              <h1>Pokemons</h1>
            </section>
          </nav>
          {children}
        </main>
         
        
       
      </body>
    </html>
  );
}
