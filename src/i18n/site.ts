export const contact = {
  whatsappNumber: '573244937738',
  whatsappDisplay: '+57 324 493 7738',
  email: 'jucajigue@gmail.com',
  instagram: '',
  calendlyUrl: 'https://calendly.com/nearpeak/30min',
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
