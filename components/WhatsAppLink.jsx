import { WHATSAPP_URL } from "@/lib/content";
export default function WhatsAppLink({ floating = false }) {
  return (
    <a
      className={
        floating
          ? "whatsapp-link whatsapp-floating"
          : "whatsapp-link whatsapp-contact"
      }
      title={floating ? "Chat on WhatsApp" : undefined}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with A-Factor on WhatsApp (opens in a new tab)"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.6a8.5 8.5 0 1 1 16.1-4.2Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="m8.3 7.3 1.5 2.5-.9 1.1a8.5 8.5 0 0 0 3.9 3.6l1-1 2.6 1.2c.1 1.4-1 2.1-2.2 2-3.8-.5-7.6-4.1-8-7-.1-1.1.9-2.4 2.1-2.4Z"
          fill="currentColor"
        />
      </svg>
      <span className={floating ? "sr-only" : undefined}>Chat on WhatsApp</span>
      {!floating && <span aria-hidden="true">↗</span>}
    </a>
  );
}
