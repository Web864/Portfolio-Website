// Single source of truth for contact details and site-wide constants.
// Details below come from Rabia's CV. Leave `phone` empty to hide Call / WhatsApp buttons.
export const SITE = {
  name: 'Rabia Naz',
  role: 'Frontend / Full Stack Developer',
  stack: ['React.js', 'Next.js', 'Laravel', 'PostgreSQL'],
  url: 'https://web864.github.io/Portfolio-Website',
  email: 'rabianaz864@gmail.com',
  phone: '+923011231864',
  phoneDisplay: '0301-1231864',
  linkedin: 'https://www.linkedin.com/in/rabia-naz-frontend',
  github: 'https://github.com/RabiaNaz864',
  location: 'Lahore / Faisalabad, Pakistan',
  availability: 'Available for junior frontend or full-stack opportunities in Lahore / Faisalabad.',
  // Optional: set REACT_APP_FORM_ENDPOINT (Formspree, Web3Forms, etc.) to send the
  // contact form to a service. Without it the form opens the visitor's email app.
  formEndpoint: process.env.REACT_APP_FORM_ENDPOINT || '',
};

export const publicPath = (p = '') => `${process.env.PUBLIC_URL || ''}${p}`;

export const telHref = () => (SITE.phone ? `tel:${SITE.phone.replace(/[^\d+]/g, '')}` : '');
export const whatsappHref = () =>
  SITE.phone ? `https://wa.me/${SITE.phone.replace(/\D/g, '')}` : '';
