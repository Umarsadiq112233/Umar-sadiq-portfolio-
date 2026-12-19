import { profile } from "@/lib-data/data";
import BrandIcon from "./BrandIcon";

export default function WhatsAppFab() {
  return (
    <a
      href={profile.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7"
    >
      <span className="anim-float block">
        <span className="glass glass-hover grid h-14 w-14 place-items-center rounded-full">
          <BrandIcon name="WhatsApp" className="h-7 w-7" />
        </span>
      </span>
    </a>
  );
}
