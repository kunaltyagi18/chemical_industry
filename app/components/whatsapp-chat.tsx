import { company } from "../content";

const number = company.phones[0].href.replace(/\D/g, "");
const message = encodeURIComponent("Hello, I'd like to enquire about industrial materials.");

export function WhatsAppChat() {
  return (
    <a
      className="whatsapp-chat"
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path
          d="m3.5 16.9-1.1 4.7 4.8-1.3a9.7 9.7 0 1 0-3.7-3.4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M8.1 6.8c-.3-.4-.7-.4-1-.2-.7.3-1.1 1.1-1.1 1.9 0 2.9 3.8 6.9 6.6 8.2.8.4 1.6.6 2.3.5.7-.2 1.6-1 1.7-1.7 0-.2-.2-.4-.4-.5l-2.3-1.1c-.3-.1-.5-.2-.7.1l-.8 1c-.1.2-.3.2-.5.1a8.6 8.6 0 0 1-3.7-3.2c-.1-.2-.1-.4.1-.6l.6-.7c.2-.2.2-.4.1-.6L8.1 6.8Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
