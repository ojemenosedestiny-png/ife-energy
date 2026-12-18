import { whatsappLink } from "@/lib/site";
import { WhatsAppGlyph } from "./Icons";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ifé Energy on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-8px_rgb(37_211_102/0.6)] transition hover:scale-105 active:scale-95 md:bottom-7 md:right-7"
    >
      <WhatsAppGlyph />
      <span className="hidden pr-1.5 text-sm font-semibold md:group-hover:inline">Chat with us</span>
    </a>
  );
}
