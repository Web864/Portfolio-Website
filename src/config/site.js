// Single source of truth for contact details and site-wide constants.
// Leave `phone` empty to hide the call / WhatsApp buttons everywhere.
export const SITE = {
  name: 'Rabia Naz',
  role: 'React & Next.js Developer',
  url: 'https://web864.github.io/Portfolio-Website',
  email: 'thelogic266@gmail.com',
  phone: '', // international format, e.g. '+923001234567'
  linkedin: 'https://www.linkedin.com/in/rabia-naz-frontend',
  github: 'https://github.com/Web864',
  location: 'Faisalabad, Punjab, Pakistan',
  // Optional: set REACT_APP_FORM_ENDPOINT (Formspree, Web3Forms, etc.) to send the
  // contact form to a service. Without it the form opens the visitor's email app.
  formEndpoint: process.env.REACT_APP_FORM_ENDPOINT || '',
};

export const publicPath = (p = '') => `${process.env.PUBLIC_URL || ''}${p}`;

export const telHref = () => (SITE.phone ? `tel:${SITE.phone.replace(/[^\d+]/g, '')}` : '');
export const whatsappHref = () =>
  SITE.phone ? `https://wa.me/${SITE.phone.replace(/\D/g, '')}` : '';
