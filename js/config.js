window.ZL_CONFIG = {
  brandName: "Zeréntora Lab",
  tagline: "Intelligent by Design",
  locale: "es-AR",
  basePath: ".",
  canonicalBaseUrl: "[CONFIGURAR_DOMINIO_CANONICO]",
  whatsapp: {
    phoneE164: "[CONFIGURAR_NUMERO_WHATSAPP_E164]",
    defaultMessage: "Hola Zeréntora Lab, quisiera consultar sobre sus recursos y sistemas."
  },
  googleForms: {
    pilotCohortUrl: "[CONFIGURAR_URL_GOOGLE_FORM_COHORTE_PILOTO]",
    contactFormUrl: "[CONFIGURAR_URL_GOOGLE_FORM_CONTACTO]"
  },
  modules: {
    hero: true, problem: true, approach: false, ecosystem: false,
    featuredProducts: false, inDevelopment: false, whatIsNot: true,
    freeResources: true, pilotCohort: true, howItWorks: false,
    audience: true, faq: true, contact: true,
    futureNewsletter: false, futureTestimonials: false, futureCommerce: false
  }
};
window.ZL_buildWhatsAppUrl = function (customMessage) {
  const cfg = window.ZL_CONFIG.whatsapp;
  const text = encodeURIComponent(customMessage || cfg.defaultMessage);
  if (!cfg.phoneE164 || cfg.phoneE164.startsWith("[")) return "./contact.html#whatsapp";
  return "https://wa.me/" + cfg.phoneE164 + "?text=" + text;
};
