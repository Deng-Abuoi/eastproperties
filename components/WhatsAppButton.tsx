"use client";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/utils";

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 bg-foreground text-white transition-all duration-300 hover:scale-105 group"
    >
      <MessageCircle size={24} />
      <span className="absolute right-0 mr-3 bg-foreground text-white text-xs whitespace-nowrap px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat with us
      </span>
    </a>
  );
}
