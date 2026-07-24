// Google Ads conversion tracking utilities

declare global {
  interface Window {
    trackWhatsAppConversion?: () => void;
    trackTelefoneConversion?: () => void;
    trackAgendamentoConversion?: (url: string) => boolean;
  }
}

export const trackWhatsAppClick = () => {
  if (typeof window.trackWhatsAppConversion === 'function') {
    window.trackWhatsAppConversion();
  }
};

export const trackTelefoneClick = () => {
  if (typeof window.trackTelefoneConversion === 'function') {
    window.trackTelefoneConversion();
  }
};

export const trackAgendamentoClick = (url: string) => {
  if (typeof window.trackAgendamentoConversion === 'function') {
    return window.trackAgendamentoConversion(url);
  }
  return true;
};
