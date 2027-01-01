/**
 * Centralized contact & social links for Ad Meliora.
 */

export const CONTACT_EMAIL = 'contact.admeliora.ai@gmail.com';

export const INSTAGRAM_URL =
  'https://www.instagram.com/admeliora.ai';

export const LINKEDIN_URL = 'https://www.linkedin.com/company/admeliora-ai';

export const X_URL = 'https://x.com/admeliora_ai';

export const YOUTUBE_URL =
  'https://youtube.com/@admeliora_ai?si=3ifFUOiEppsogmlo';

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: INSTAGRAM_URL,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: LINKEDIN_URL,
    external: true,
  },
];

export const FOOTER_SOCIALS = [
  { label: 'LinkedIn', href: LINKEDIN_URL },
  { label: 'Instagram', href: INSTAGRAM_URL },
  { label: 'X', href: X_URL },
  { label: 'YouTube', href: YOUTUBE_URL },
];
