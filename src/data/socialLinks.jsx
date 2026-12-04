import { MessageCircle } from "lucide-react";

const LinkedInIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.5 8.5H3V21h3.5V8.5ZM4.75 3A2.05 2.05 0 1 0 4.75 7.1 2.05 2.05 0 0 0 4.75 3ZM21 13.85c0-3.77-2-5.52-4.68-5.52-2.15 0-3.11 1.18-3.64 2.01V8.5H9.18V21h3.5v-6.19c0-1.63.31-3.21 2.33-3.21 1.99 0 2.02 1.86 2.02 3.32V21H21v-7.15Z" />
  </svg>
);

const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 8h3V4h-3c-3.31 0-5 1.69-5 5v2H6v4h3v9h4v-9h3.5l.5-4H13V9c0-.67.33-1 1-1Z" />
  </svg>
);

export const socialLinks = [
  {
    label: "LinkedIn",
    icon: LinkedInIcon,
    href: "https://www.linkedin.com/in/your-profile",
  },
  {
    label: "Facebook",
    icon: FacebookIcon,
    href: "https://www.facebook.com/your-profile",
  },
  {
    label: "WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/254769622976",
  },
];
