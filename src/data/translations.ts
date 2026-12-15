export type Language = 'pt' | 'en' | 'es';

export interface TranslationContent {
  nav: {
    home: string;
    about: string;
    pillars: string;
    solutions: string;
    leadership: string;
    partners: string;
    schools: string;
    contact: string;
    menuButton: string;
    closeMenu: string;
    ctaSolutions: string;
    shareLabel: string;
    copiedToast: string;
  };
  ctas: {
    pillarsLine1: string;
    pillarsLine2: string;
    pillarsUrl: string;
    productsLine1: string;
    productsLine2: string;
    productsUrl: string;
    kioskiLine1: string;
    kioskiLine2: string;
    kioskiUrl: string;
    eventsLine1: string;
    eventsLine2: string;
    eventsUrl: string;
    contractTitleLine1: string;
    contractTitleLine2: string;
    contractLine1: string;
    contractLine2: string;
    contractUrl: string;
    contractSecondary: string;
  };
  whoWeAre: {
    title: string;
    p1: string;
    quote: string;
    p2: string;
  };
  pillars: {
    title: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  storyOne: {
    lead: string;
    body: string;
    highlights: {
      title: string;
      desc: string;
    }[];
    quote: string;
  };
  storyTwo: {
    lead: string;
    body: string;
    highlights: {
      title: string;
      desc: string;
    }[];
  };
  leadership: {
    kicker: string;
    headline: string;
    quote: string;
    p1: string;
    p2: string;
    signatureName: string;
    signatureRole: string;
  };
  partners: {
    title: string;
    subtitle: string;
    viewDetails: string;
    modalBadge: string;
    modalWhatsapp: string;
    modalWebsite: string;
    modalBack: string;
  };
  schools: {
    kicker: string;
    badge: string;
    titleStart: string;
    titleHighlight: string;
    description: string;
    tag1Title: string;
    tag1Desc: string;
    tag2Title: string;
    tag2Desc: string;
    tag3Title: string;
    tag3Desc: string;
    tag4Title: string;
    tag4Desc: string;
    tag4Extra: string;
    ctaLine1: string;
    ctaLine2: string;
    whatsappUrl: string;
  };
  footer: {
    socialHeading: string;
    developedBy: string;
    rights: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  pt: {
    nav: {
      home: 'Início',
      about: 'Quem Somos',
      pillars: 'Nossos Pilares',
      solutions: 'Soluções',
      leadership: 'Liderança & Propósito',
      partners: 'Parceiros',
      schools: 'Escolas & Mentores',
      contact: 'Contato & Redes',
      menuButton: 'MENU',
      closeMenu: 'Fechar',
      ctaSolutions: 'Conhecer Soluções',
      shareLabel: 'Compartilhar link',
      copiedToast: 'Link copiado com sucesso!',
    },
    ctas: {
      pillarsLine1: 'Solicitar Sistema',
      pillarsLine2: 'Sob Medida',
      pillarsUrl: 'https://wa.me/18038889018?text=Ol%C3%A1%20Pati%2C%20estava%20navegando%20no%20link%20da%20bio%20da%20Easy%20Byz%20e%20quero%20solicitar%20um%20sistema%20sob%20medida%20para%20o%20meu%20neg%C3%B3cio!',
      productsLine1: 'Conheça Todos os',
      productsLine2: 'Nossos Produtos',
      productsUrl: 'https://easybyzcreator.com/nossosprodutos',
      kioskiLine1: 'Quero o EASY KIOSKI',
      kioskiLine2: 'para o meu negócio',
      kioskiUrl: 'https://wa.me/18038889018?text=Ol%C3%A1%20Pati%2C%20estava%20navegando%20no%20link%20da%20bio%20e%20quero%20o%20Easy%20Kioski%20para%20o%20meu%20neg%C3%B3cio!',
      eventsLine1: 'Preciso de um sistema de auto',
      eventsLine2: 'atendimento para o meu negócio',
      eventsUrl: 'https://wa.me/18038889018?text=Ol%C3%A1%20Pati%2C%20estava%20navegando%20no%20link%20da%20bio%20e%20preciso%20de%20um%20sistema%20de%20autoatendimento%20para%20o%20meu%20neg%C3%B3cio!',
      contractTitleLine1: 'Pronto para ter um sistema',
      contractTitleLine2: 'com a cara do seu negócio?',
      contractLine1: 'Contratar Agora',
      contractLine2: 'Falar no WhatsApp',
      contractUrl: 'https://wa.me/18038889018?text=Ol%C3%A1%20Pati%2C%20estava%20navegando%20no%20link%20da%20bio%20da%20Easy%20Byz%20e%20gostaria%20de%20contratar%20um%20servi%C3%A7o%20ou%20sistema%20sob%20medida!',
      contractSecondary: 'Solicitar Orçamento no Site Oficial',
    },
    whoWeAre: {
      title: 'Quem Somos',
      p1: 'A Easy Byz Creator é uma empresa global de software que nasceu para libertar micro e pequenos negócios de plataformas engessadas e mensalidades abusivas, com clientes ativos nos Estados Unidos, Brasil, Portugal e Austrália.',
      quote: 'Quando o software se adapta ao seu negócio — e não o contrário — você ganha velocidade no atendimento e economiza em cada venda.',
      p2: 'Desenvolvemos websites sob medida, aplicativos web instaláveis (PWAs), cardápios digitais, plataformas de agendamento e sistemas de autoatendimento/POS (Easy Kioski), preparados até para feiras de rua e food trucks de alto fluxo.',
    },
    pillars: {
      title: 'Nossos Pilares',
      items: [
        {
          title: 'Sob Medida',
          desc: 'Cada website, PWA ou sistema é desenhado exatamente para o fluxo do seu negócio.',
        },
        {
          title: 'Easy Kioski POS',
          desc: 'Autoatendimento e caixa ágil para lojas, eventos, feiras de rua e food trucks.',
        },
        {
          title: 'Menores Taxas',
          desc: 'Integração direta de pagamentos que reduz custos frente a plataformas engessadas.',
        },
        {
          title: 'Suporte Global',
          desc: 'Atendimento próximo em português, inglês e espanhol para mercados internacionais.',
        },
      ],
    },
    storyOne: {
      lead: 'Por trás de cada sistema, aplicativo ou autoatendimento sob medida, existe gente real, processos que precisam fluir e um negócio com identidade própria. 💡',
      body: 'Na Easy Byz Creator, unimos comportamento humano, engenharia de processos e design minimalista para criar tecnologia que faz sentido na rotina de quem vende e de quem compra — sem plataformas engessadas ou taxas abusivas.',
      highlights: [
        {
          title: 'Foco no comportamento humano:',
          desc: 'antes de desenhar qualquer tela ou fluxo, olhamos para as dores e desejos reais do dia a dia.',
        },
        {
          title: 'Organização e clareza comercial:',
          desc: 'experiência construída em operações complexas, liderança de projetos e comunicação.',
        },
        {
          title: 'Tecnologia leve no bolso e ágil no balcão:',
          desc: 'soluções sob medida para empreendedores nos Estados Unidos, Brasil, Portugal e Austrália.',
        },
      ],
      quote: '“Cada pequeno negócio tem um jeito único de encantar seus clientes. Nossa missão é transformar essa essência em software sob medida, ágil no balcão e leve no bolso.”',
    },
    storyTwo: {
      lead: 'Seu negócio não precisa se adaptar a um sistema engessado. O sistema é que precisa trabalhar a favor do seu negócio. 💡',
      body: 'Na Easy Byz Creator, desenvolvemos software sob medida para micro e pequenos empreendedores que buscam vender mais, atender mais rápido e pagar menos taxas — sem mensalidades abusivas ou plataformas engessadas.',
      highlights: [
        {
          title: 'Websites e Apps (PWAs):',
          desc: 'presença digital profissional, rápida e instalável direto no celular do seu cliente.',
        },
        {
          title: 'Cardápios Digitais e Agendamentos:',
          desc: 'pedidos e horários organizados na palma da mão, sem retrabalho.',
        },
        {
          title: 'Easy Kioski POS:',
          desc: 'autoatendimento e ponto de venda ágil para lojas, cafeterias, feiras de rua e food trucks de alto fluxo.',
        },
        {
          title: 'Atuação Global:',
          desc: 'soluções com atendimento próximo em português, inglês e espanhol para empreendedores nos Estados Unidos, Brasil, Portugal e Austrália.',
        },
      ],
    },
    leadership: {
      kicker: 'LIDERANÇA & PROPÓSITO',
      headline: 'A interseção entre mente humana, processos e tecnologia',
      quote: 'Cada pequeno negócio tem um jeito único de encantar seus clientes. Nossa missão é transformar essa essência em software sob medida, ágil no balcão e leve no bolso.',
      p1: 'A Easy Byz Creator nasceu da visão prática de Patrícia Guimarães (Pati) ao acompanhar de perto a rotina de micro e pequenos empreendedores que precisavam de tecnologia ágil, acessível e realmente adaptada ao seu dia a dia — sem depender de plataformas engessadas ou taxas abusivas.',
      p2: 'Com mais de 20 anos de experiência à frente de operações de alta complexidade no turismo pedagógico (Patitour), além de sua trajetória como autora best-seller e fundadora da Geração Literária, Pati traz para o mundo digital uma visão milimétrica de organização, clareza comercial e experiência do cliente. Sua formação em Psicanálise complementa essa bagagem: antes de desenhar qualquer tela ou sistema, o foco é compreender o comportamento humano, os desejos e as dores reais de quem compra e de quem vende.',
      signatureName: 'Patrícia Guimarães (Pati)',
      signatureRole: 'FUNDADORA · EASY BYZ CREATOR',
    },
    partners: {
      title: 'Parceiros em Destaque',
      subtitle: 'Ecossistema de negócios recomendados',
      viewDetails: 'Ver Detalhes',
      modalBadge: 'Parceiro Oficial',
      modalWhatsapp: 'Falar no WhatsApp',
      modalWebsite: 'Acessar Link Oficial',
      modalBack: 'Voltar',
    },
    schools: {
      kicker: 'Novidade',
      badge: 'Exclusivo',
      titleStart: 'PARCERIAS',
      titleHighlight: '(ESCOLAS E MENTORES: GASTRONOMIA E CONFEITARIA)',
      description: 'Transforme o aprendizado dos seus alunos em um negócio real, profissional e lucrativo. Ofereça aos seus alunos o ecossistema digital definitivo para gerenciar pedidos, produção e finanças — tudo com a identidade visual deles e a chancela oficial da sua escola.',
      tag1Title: '10% Comissão',
      tag1Desc: 'Recorrente para sua escola',
      tag2Title: 'Web App PWA',
      tag2Desc: 'Direto no celular do cliente',
      tag3Title: 'Chancela Oficial',
      tag3Desc: 'A autoridade da sua escola',
      tag4Title: '0% Taxa Abusiva',
      tag4Desc: 'Lucro integral para o aluno',
      tag4Extra: 'sem taxas extras e com mensalidade fixa',
      ctaLine1: 'Saiba Mais Como',
      ctaLine2: 'Funciona a Parceria',
      whatsappUrl: 'https://wa.me/18038889018?text=Ol%C3%A1%20Pati%2C%20estava%20navegando%20no%20link%20da%20bio%20do%20Instagram%20e%20quero%20saber%20mais%20detalhes%20da%20parceria%20com%20escolas.',
    },
    footer: {
      socialHeading: 'Conecte-se com a Easy Byz',
      developedBy: 'DEVELOPED BY',
      rights: 'Easy Byz Creator. Todos os direitos reservados.',
      backToTop: 'Voltar ao topo',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'Who We Are',
      pillars: 'Our Pillars',
      solutions: 'Solutions',
      leadership: 'Leadership & Purpose',
      partners: 'Partners',
      schools: 'Schools & Mentors',
      contact: 'Contact & Social',
      menuButton: 'MENU',
      closeMenu: 'Close',
      ctaSolutions: 'Explore Solutions',
      shareLabel: 'Share link',
      copiedToast: 'Link copied to clipboard!',
    },
    ctas: {
      pillarsLine1: 'Request a Custom',
      pillarsLine2: 'System Now',
      pillarsUrl: 'https://wa.me/18038889018?text=Hello%20Pati%2C%20I%20was%20browsing%20the%20Easy%20Byz%20bio%20link%20and%20want%20to%20request%20a%20custom%20system%20for%20my%20business!',
      productsLine1: 'Explore All of',
      productsLine2: 'Our Products',
      productsUrl: 'https://easybyzcreator.com/nossosprodutos',
      kioskiLine1: 'I Want EASY KIOSKI',
      kioskiLine2: 'for My Business',
      kioskiUrl: 'https://wa.me/18038889018?text=Hello%20Pati%2C%20I%20saw%20Easy%20Kioski%20on%20your%20bio%20link%20and%20want%20it%20for%20my%20business!',
      eventsLine1: 'I Need a Self-Service',
      eventsLine2: 'System for My Business',
      eventsUrl: 'https://wa.me/18038889018?text=Hello%20Pati%2C%20I%20saw%20your%20bio%20link%20and%20I%20need%20a%20self-service%20system%20for%20my%20business!',
      contractTitleLine1: 'Ready to launch a system',
      contractTitleLine2: 'tailored to your business?',
      contractLine1: 'Hire Now',
      contractLine2: 'Chat on WhatsApp',
      contractUrl: 'https://wa.me/18038889018?text=Hello%20Pati%2C%20I%20was%20browsing%20the%20Easy%20Byz%20bio%20link%20and%20would%20like%20to%20hire%20a%20custom%20service%20or%20system!',
      contractSecondary: 'Request Quote on Official Website',
    },
    whoWeAre: {
      title: 'Who We Are',
      p1: 'Easy Byz Creator is a global software company born to free micro and small businesses from rigid platforms and abusive monthly fees, with active clients across the United States, Brazil, Portugal, and Australia.',
      quote: 'When software adapts to your business — and not the other way around — you speed up customer service and save money on every sale.',
      p2: 'We build custom websites, installable web apps (PWAs), digital menus, booking platforms, and self-service/POS systems (Easy Kioski), ready even for high-traffic street markets and food trucks.',
    },
    pillars: {
      title: 'Our Pillars',
      items: [
        {
          title: 'Tailor-Made',
          desc: 'Every website, PWA, or system is engineered precisely for your business workflow.',
        },
        {
          title: 'Easy Kioski POS',
          desc: 'Self-service and fast checkout for shops, events, street markets, and food trucks.',
        },
        {
          title: 'Lower Fees',
          desc: 'Direct payment integration that cuts costs compared to rigid platforms.',
        },
        {
          title: 'Global Support',
          desc: 'Close support in Portuguese, English, and Spanish for international markets.',
        },
      ],
    },
    storyOne: {
      lead: 'Behind every custom system, app, or self-service kiosk, there are real people, workflows that need to flow, and a business with its own identity. 💡',
      body: 'At Easy Byz Creator, we combine human behavior, process engineering, and minimalist design to build technology that makes sense in the daily routine of sellers and buyers — without rigid platforms or abusive fees.',
      highlights: [
        {
          title: 'Focus on human behavior:',
          desc: 'before designing any screen or workflow, we study real everyday needs and desires.',
        },
        {
          title: 'Organization & commercial clarity:',
          desc: 'experience built across complex operations, project leadership, and communication.',
        },
        {
          title: 'Light on the pocket, fast at the counter:',
          desc: 'custom solutions for entrepreneurs in the United States, Brazil, Portugal, and Australia.',
        },
      ],
      quote: '“Every small business has a unique way of delighting its customers. Our mission is to transform that essence into custom software that is fast at the counter and light on your budget.”',
    },
    storyTwo: {
      lead: 'Your business should not have to adapt to a rigid system. The system should work in favor of your business. 💡',
      body: 'At Easy Byz Creator, we develop custom software for micro and small entrepreneurs looking to sell more, serve faster, and pay fewer fees — without abusive monthly subscriptions or rigid platforms.',
      highlights: [
        {
          title: 'Websites & Apps (PWAs):',
          desc: 'professional, fast digital presence installable straight on your customer’s phone.',
        },
        {
          title: 'Digital Menus & Bookings:',
          desc: 'orders and appointments organized in the palm of your hand with zero rework.',
        },
        {
          title: 'Easy Kioski POS:',
          desc: 'self-service and fast point-of-sale for shops, cafés, street markets, and high-traffic food trucks.',
        },
        {
          title: 'Global Reach:',
          desc: 'solutions with close support in Portuguese, English, and Spanish for entrepreneurs across the United States, Brazil, Portugal, and Australia.',
        },
      ],
    },
    leadership: {
      kicker: 'LEADERSHIP & PURPOSE',
      headline: 'The intersection between the human mind, processes, and technology',
      quote: 'Every small business has a unique way of delighting its customers. Our mission is to transform that essence into custom software that is fast at the counter and light on your budget.',
      p1: 'Easy Byz Creator was born from the hands-on vision of Patrícia Guimarães (Pati) after closely following the daily reality of micro and small entrepreneurs who needed agile, accessible technology truly adapted to their workflow — without relying on rigid platforms or abusive fees.',
      p2: 'With over 20 years of experience leading high-complexity educational tourism operations (Patitour), alongside her journey as a best-selling author and founder of Geração Literária, Pati brings pinpoint organization, commercial clarity, and customer experience into the digital world. Her background in Psychoanalysis completes this foundation: before designing any screen or system, the focus is understanding human behavior, desires, and the real pain points of both buyers and sellers.',
      signatureName: 'Patrícia Guimarães (Pati)',
      signatureRole: 'FOUNDER · EASY BYZ CREATOR',
    },
    partners: {
      title: 'Featured Partners',
      subtitle: 'Recommended business ecosystem',
      viewDetails: 'View Details',
      modalBadge: 'Official Partner',
      modalWhatsapp: 'Chat on WhatsApp',
      modalWebsite: 'Visit Official Link',
      modalBack: 'Back',
    },
    schools: {
      kicker: 'New Program',
      badge: 'Exclusive',
      titleStart: 'PARTNERSHIPS',
      titleHighlight: '(SCHOOLS & MENTORS: GASTRONOMY & PASTRY)',
      description: 'Turn your students’ learning into a real, professional, and profitable business. Offer your students the ultimate digital ecosystem to manage orders, production, and finances — all with their own visual identity and your school’s official endorsement.',
      tag1Title: '10% Commission',
      tag1Desc: 'Recurring for your school',
      tag2Title: 'PWA Web App',
      tag2Desc: 'Direct on client’s phone',
      tag3Title: 'Official Endorsement',
      tag3Desc: 'Your school’s authority',
      tag4Title: '0% Abusive Fees',
      tag4Desc: 'Full profit for the student',
      tag4Extra: 'no extra fees with fixed monthly rate',
      ctaLine1: 'Learn How the',
      ctaLine2: 'Partnership Works',
      whatsappUrl: 'https://wa.me/18038889018?text=Hello%20Pati%2C%20I%20was%20browsing%20the%20Instagram%20bio%20link%20and%20would%20like%20to%20know%20more%20details%20about%20the%20school%20partnership.',
    },
    footer: {
      socialHeading: 'Connect with Easy Byz',
      developedBy: 'DEVELOPED BY',
      rights: 'Easy Byz Creator. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Quiénes Somos',
      pillars: 'Nuestros Pilares',
      solutions: 'Soluciones',
      leadership: 'Liderazgo y Propósito',
      partners: 'Aliados',
      schools: 'Escuelas y Mentores',
      contact: 'Contacto y Redes',
      menuButton: 'MENÚ',
      closeMenu: 'Cerrar',
      ctaSolutions: 'Conocer Soluciones',
      shareLabel: 'Compartir enlace',
      copiedToast: '¡Enlace copiado con éxito!',
    },
    ctas: {
      pillarsLine1: 'Solicitar Sistema',
      pillarsLine2: 'a Medida',
      pillarsUrl: 'https://wa.me/18038889018?text=%C2%A1Hola%20Pati%2C%20estaba%20navegando%20en%20el%20enlace%20de%20la%20bio%20de%20Easy%20Byz%20y%20quiero%20solicitar%20un%20sistema%20a%20medida%20para%20mi%20negocio!',
      productsLine1: 'Conoce Todos',
      productsLine2: 'Nuestros Productos',
      productsUrl: 'https://easybyzcreator.com/nossosprodutos',
      kioskiLine1: 'Quiero EASY KIOSKI',
      kioskiLine2: 'para Mi Negocio',
      kioskiUrl: 'https://wa.me/18038889018?text=%C2%A1Hola%20Pati%2C%20vi%20sobre%20Easy%20Kioski%20en%20tu%20enlace%20de%20la%20bio%20y%20lo%20quiero%20para%20mi%20negocio!',
      eventsLine1: 'Necesito un Sistema de',
      eventsLine2: 'Autoservicio para Mi Negocio',
      eventsUrl: 'https://wa.me/18038889018?text=%C2%A1Hola%20Pati%2C%20estaba%20navegando%20en%20el%20enlace%20de%20la%20bio%20y%20necesito%20un%20sistema%20de%20autoservicio%20para%20mi%20negocio!',
      contractTitleLine1: '¿Listo para tener un sistema',
      contractTitleLine2: 'con la identidad de tu negocio?',
      contractLine1: 'Contratar Ahora',
      contractLine2: 'Hablar por WhatsApp',
      contractUrl: 'https://wa.me/18038889018?text=%C2%A1Hola%20Pati%2C%20estaba%20navegando%20en%20el%20enlace%20de%20la%20bio%20de%20Easy%20Byz%20y%20me%20gustar%C3%ADa%20contratar%20un%20servicio%20o%20sistema%20a%20medida!',
      contractSecondary: 'Solicitar Presupuesto en el Sitio Oficial',
    },
    whoWeAre: {
      title: 'Quiénes Somos',
      p1: 'Easy Byz Creator es una empresa global de software que nació para liberar a micro y pequeños negocios de plataformas rígidas y mensualidades abusivas, con clientes activos en Estados Unidos, Brasil, Portugal y Australia.',
      quote: 'Cuando el software se adapta a tu negocio — y no al revés — ganas velocidad en la atención y ahorras en cada venta.',
      p2: 'Desarrollamos sitios web a medida, aplicaciones web instalables (PWAs), menús digitales, plataformas de reservas y sistemas de autoservicio/POS (Easy Kioski), listos incluso para ferias callejeras y food trucks de alto flujo.',
    },
    pillars: {
      title: 'Nuestros Pilares',
      items: [
        {
          title: 'A Medida',
          desc: 'Cada sitio web, PWA o sistema se diseña exactamente para el flujo de tu negocio.',
        },
        {
          title: 'Easy Kioski POS',
          desc: 'Autoservicio y caja ágil para tiendas, eventos, ferias callejeras y food trucks.',
        },
        {
          title: 'Menores Tasas',
          desc: 'Integración directa de pagos que reduce costos frente a plataformas rígidas.',
        },
        {
          title: 'Soporte Global',
          desc: 'Atención cercana en portugués, inglés y español para mercados internacionales.',
        },
      ],
    },
    storyOne: {
      lead: 'Detrás de cada sistema, aplicación o autoservicio a medida, hay personas reales, procesos que necesitan fluir y un negocio con identidad propia. 💡',
      body: 'En Easy Byz Creator unimos comportamiento humano, ingeniería de procesos y diseño minimalista para crear tecnología que tiene sentido en la rutina de quien vende y de quien compra — sin plataformas rígidas ni tasas abusivas.',
      highlights: [
        {
          title: 'Enfoque en el comportamiento humano:',
          desc: 'antes de diseñar cualquier pantalla o flujo, observamos las necesidades y deseos reales del día a día.',
        },
        {
          title: 'Organización y claridad comercial:',
          desc: 'experiencia construida en operaciones complejas, liderazgo de proyectos y comunicación.',
        },
        {
          title: 'Tecnología ligera en el bolsillo y ágil en el mostrador:',
          desc: 'soluciones a medida para emprendedores en Estados Unidos, Brasil, Portugal y Australia.',
        },
      ],
      quote: '“Cada pequeño negocio tiene una forma única de encantar a sus clientes. Nuestra misión es transformar esa esencia en software a medida, ágil en el mostrador y ligero en el bolsillo.”',
    },
    storyTwo: {
      lead: 'Tu negocio no tiene que adaptarse a un sistema rígido. El sistema es quien debe trabajar a favor de tu negocio. 💡',
      body: 'En Easy Byz Creator desarrollamos software a medida para micro y pequeños emprendedores que buscan vender más, atender más rápido y pagar menos comisiones — sin mensualidades abusivas ni plataformas rígidas.',
      highlights: [
        {
          title: 'Sitios Web y Apps (PWAs):',
          desc: 'presencia digital profesional, rápida e instalable directamente en el celular de tu cliente.',
        },
        {
          title: 'Menús Digitales y Reservas:',
          desc: 'pedidos y horarios organizados en la palma de la mano, sin retrabajos.',
        },
        {
          title: 'Easy Kioski POS:',
          desc: 'autoservicio y punto de venta ágil para tiendas, cafeterías, ferias callejeras y food trucks de alto flujo.',
        },
        {
          title: 'Presencia Global:',
          desc: 'soluciones con atención cercana en portugués, inglés y español para emprendedores en Estados Unidos, Brasil, Portugal y Australia.',
        },
      ],
    },
    leadership: {
      kicker: 'LIDERAZGO Y PROPÓSITO',
      headline: 'La intersección entre mente humana, procesos y tecnología',
      quote: 'Cada pequeño negocio tiene una forma única de encantar a sus clientes. Nuestra misión es transformar esa esencia en software a medida, ágil en el mostrador y ligero en el bolsillo.',
      p1: 'Easy Byz Creator nació de la visión práctica de Patrícia Guimarães (Pati) al acompañar de cerca la rutina de micro y pequeños emprendedores que necesitaban tecnología ágil, accesible y realmente adaptada a su día a día — sin depender de plataformas rígidas ni comisiones abusivas.',
      p2: 'Con más de 20 años de experiencia al frente de operaciones de alta complejidad en turismo pedagógico (Patitour), además de su trayectoria como autora best-seller y fundadora de Geração Literária, Pati aporta al mundo digital una visión milimétrica de organización, claridad comercial y experiencia del cliente. Su formación en Psicoanálisis complementa esta trayectoria: antes de diseñar cualquier pantalla o sistema, el enfoque es comprender el comportamiento humano, los deseos y las necesidades reales de quien compra y de quien vende.',
      signatureName: 'Patrícia Guimarães (Pati)',
      signatureRole: 'FUNDADORA · EASY BYZ CREATOR',
    },
    partners: {
      title: 'Aliados Destacados',
      subtitle: 'Ecosistema de negocios recomendados',
      viewDetails: 'Ver Detalles',
      modalBadge: 'Aliado Oficial',
      modalWhatsapp: 'Hablar por WhatsApp',
      modalWebsite: 'Ir al Enlace Oficial',
      modalBack: 'Volver',
    },
    schools: {
      kicker: 'Novedad',
      badge: 'Exclusivo',
      titleStart: 'ALIANZAS',
      titleHighlight: '(ESCUELAS Y MENTORES: GASTRONOMÍA Y REPOSTERÍA)',
      description: 'Transforma el aprendizaje de tus alumnos en un negocio real, profesional y rentable. Ofrece a tus alumnos el ecosistema digital definitivo para gestionar pedidos, producción y finanzas — todo con su identidad visual y el respaldo oficial de tu escuela.',
      tag1Title: '10% Comisión',
      tag1Desc: 'Recurrente para tu escuela',
      tag2Title: 'Web App PWA',
      tag2Desc: 'Directo en el celular del cliente',
      tag3Title: 'Respaldo Oficial',
      tag3Desc: 'La autoridad de tu escuela',
      tag4Title: '0% Tasa Abusiva',
      tag4Desc: 'Beneficio íntegro para el alumno',
      tag4Extra: 'sin tasas extras y con mensualidad fija',
      ctaLine1: 'Conoce Cómo',
      ctaLine2: 'Funciona la Alianza',
      whatsappUrl: 'https://wa.me/18038889018?text=Hola%20Pati%2C%20estaba%20navegando%20en%20el%20enlace%20de%20la%20bio%20de%20Instagram%20y%20quiero%20saber%20m%C3%A1s%20detalles%20sobre%20la%20alianza%20con%20escuelas.',
    },
    footer: {
      socialHeading: 'Conéctate con Easy Byz',
      developedBy: 'DEVELOPED BY',
      rights: 'Easy Byz Creator. Todos los derechos reservados.',
      backToTop: 'Volver arriba',
    },
  },
};
