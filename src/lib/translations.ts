export type Locale = 'es' | 'en';

export const translations: Record<Locale, Record<string, string>> = {
  es: {
    // Nav
    'nav.simulador': 'Simulador',
    'nav.servicios': 'Servicios',
    'nav.tecnologia': 'Comparativa',
    'nav.precios': 'Paquetes',
    'nav.opiniones': 'Opiniones',

    // CTA
    'cta.agendar': 'Agendar cita',
    'cta.probar': 'Probar tonalidades',
    'whatsapp.cta': 'Cotiza 24/7 por WhatsApp',
    'whatsapp.ctaMobile': 'Cotiza 24/7',

    // Hero
    'hero.heading': 'Frío por dentro. Impecable por fuera.',
    'hero.sub':
      'Polarizado cerámico, PPF y coating con corte digital de precisión.',
    'hero.caption': 'Instalación en estudio',
    'hero.statUv': '99.9%',
    'hero.statUvLabel': 'Rayos UV bloqueados',
    'hero.statIr': '96%',
    'hero.statIrLabel': 'Calor infrarrojo rechazado',
    'hero.statWarranty': 'De por vida',
    'hero.statWarrantyLabel': 'Garantía en película cerámica',

    // Badge
    'badge.bot': 'Atención por WhatsApp',
    'badge.cotizaciones': 'Cotiza 24/7',

    // Trust highlights
    'trust.garantia': 'Garantía De Por Vida',
    'trust.garantiaDesc': 'En películas cerámicas y PPF',
    'trust.calor': 'Control Solar',
    'trust.calorDesc': 'Mayor confort en el interior',
    'trust.precision': 'Plotter de Precisión',
    'trust.precisionDesc': 'Corte digital sin contacto',
    'trust.tiempo': 'Agenda Flexible',
    'trust.tiempoDesc': 'Consulta disponibilidad',

    // Marquee
    'marquee.title': 'Corte digital certificado para vehículos de alta gama',

    // Banner
    'banner.title': 'Cotiza hoy.',
    'banner.sub':
      'Envíanos por WhatsApp el modelo de tu vehículo y el servicio que buscas.',
    'banner.cta': 'Cotiza 24/7 por WhatsApp',

    // Footer
    'footer.copy': '© 2026 Exclusive Tint. Todos los derechos reservados.',
  },

  en: {
    // Nav
    'nav.simulador': 'Simulator',
    'nav.servicios': 'Services',
    'nav.tecnologia': 'Before & After',
    'nav.precios': 'Packages',
    'nav.opiniones': 'Reviews',

    // CTA
    'cta.agendar': 'Book appointment',
    'cta.probar': 'Try shades',
    'whatsapp.cta': 'Get a WhatsApp quote 24/7',
    'whatsapp.ctaMobile': 'Quote 24/7',

    // Hero
    'hero.heading': 'Cool inside. Flawless outside.',
    'hero.sub':
      'Ceramic tint, paint protection and coating, precision-cut for your car.',
    'hero.caption': 'Studio installation',
    'hero.statUv': '99.9%',
    'hero.statUvLabel': 'UV rays blocked',
    'hero.statIr': '96%',
    'hero.statIrLabel': 'Infrared heat rejected',
    'hero.statWarranty': 'Lifetime',
    'hero.statWarrantyLabel': 'Ceramic film warranty',

    // Badge
    'badge.bot': 'WhatsApp contact',
    'badge.cotizaciones': 'Quotes 24/7',

    // Trust highlights
    'trust.garantia': 'Lifetime Warranty',
    'trust.garantiaDesc': 'On ceramic films & PPF',
    'trust.calor': 'Solar Control',
    'trust.calorDesc': 'More comfort inside',
    'trust.precision': 'Precision Plotter',
    'trust.precisionDesc': 'No‑touch digital cutting',
    'trust.tiempo': 'Flexible Scheduling',
    'trust.tiempoDesc': 'Ask for availability',

    // Marquee
    'marquee.title': 'Digital computer‑cut certified for high‑end vehicles',

    // Banner
    'banner.title': 'Get a quote today.',
    'banner.sub':
      'Send us your vehicle model and the service you need on WhatsApp.',
    'banner.cta': 'Get a WhatsApp quote 24/7',

    // Footer
    'footer.copy': '© 2026 Exclusive Tint. All rights reserved.',
  },
};
