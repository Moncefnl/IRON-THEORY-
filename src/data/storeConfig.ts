import { Locale } from './i18n';

export const STORE_CONTACT: {
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  hours: Record<Locale, string>;
} = {
  // Edit customer service number & links here
  phoneDisplay: '+213 550 84 21 90',
  phoneHref: 'tel:+213550842190',
  whatsappHref: 'https://wa.me/213550842190',
  hours: {
    en: 'Sat–Thu · 09:00–19:00',
    fr: 'Sam–Jeu · 09h00–19h00',
    ar: 'السبت–الخميس · 09:00–19:00',
  },
};
