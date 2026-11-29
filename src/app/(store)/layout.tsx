import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { Toaster } from "@/components/toaster";
import { ChristmasSnow } from "@/components/christmas-snow";
import { navidadActiva } from "@/lib/navidad";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
      <Toaster />
      {navidadActiva() && <ChristmasSnow />}
    </>
  );
}
