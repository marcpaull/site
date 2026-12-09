// Marc Paull — full-site language (i18n).
// English is the default. Detection is automatic by IP (ipapi.co — free,
// no API key, no login) with navigator.language as fallback. A manual
// choice in the footer selector is saved in localStorage and always
// wins over IP detection. Translation works by matching the exact
// English text on the page, so the whole site translates — nav, hero,
// packages, portfolio, services, pricing, about, FAQ, form and footer.
(function () {
  'use strict';

  var T = {
    'pt-PT': {
      'Work': 'Trabalhos', 'Services': 'Serviços', 'Pricing': 'Preços', 'About': 'Sobre mim', 'Contact': 'Contacto',
      'Menu': 'Menu', 'Get in touch': 'Contacto',
      'Available for new projects': 'Disponível para novos projetos',
      'See packages — from $97 ↗': 'Ver pacotes — desde $97 ↗',
      'Portfolio ↓': 'Portefólio ↓',
      'Independent developer, designer & AI specialist. Landing pages, websites and sales funnels for founders who care about the details — and about results.': 'Programador, designer e especialista em IA independente. Landing pages, websites e funis de vendas para fundadores que se preocupam com os detalhes — e com resultados.',
      'No agency. No waiting weeks. One person, one project, delivered fast.': 'Sem agência. Sem esperar semanas. Uma pessoa, um projeto, entregue depressa.',
      'Landing Pages': 'Landing Pages', 'Web Design': 'Web Design', 'Sales Funnels': 'Funis de Vendas', 'AI Automation': 'Automação com IA',
      'Our Packages': 'Os Nossos Pacotes', 'All packages': 'Todos os pacotes',
      'Landing Express': 'Landing Express', 'Landing Pro': 'Landing Pro',
      'Website Starter': 'Website Starter', 'Website Pro': 'Website Pro',
      'Funnel Starter': 'Funnel Starter', 'Funnel Complete': 'Funnel Complete',
      'Landing Page': 'Landing Page', 'Landing + Automation': 'Landing + Automação',
      'Website': 'Website', 'Website + Funnel': 'Website + Funnel', 'Sales Funnel': 'Funil de Vendas', 'Full Funnel': 'Funnel Completo',
      'Portfolio': 'Portefólio', 'Start a project': 'Começar um projeto',
      'Eight examples of the kind of work I deliver. Each one opens on its own page — tell me which ones to replace with your real projects.': 'Oito exemplos do tipo de trabalho que entrego. Cada um abre na sua própria página — diga-me quais substituir pelos seus projetos reais.',
      'Coach Landing Page': 'Landing Page para Coach', 'Consultant Website': 'Website para Consultor',
      'E-commerce Sales Funnel': 'Funil de Vendas E-commerce', 'Local Services Website': 'Website para Serviços Locais',
      'SaaS Landing Page': 'Landing Page SaaS', 'Real Estate Website': 'Website Imobiliário',
      'Fitness Sales Funnel': 'Funil de Vendas Fitness', 'Agency Sales Funnel': 'Funil de Vendas para Agência',
      'Services': 'Serviços',
      'Everything a growing brand needs to show up well, from the first idea to the live site.': 'Tudo o que uma marca em crescimento precisa para se apresentar bem, da primeira ideia ao site online.',
      'AI Automation': 'Automação com IA', 'Email Sequences': 'Sequências de E-mail', 'Booking & Payments': 'Reservas e Pagamentos',
      'Conversion Design': 'Design de Conversão', 'SEO & Speed': 'SEO e Velocidade',
      'One focused page, one offer, one action — from $97, delivered in 24h.': 'Uma página focada, uma oferta, uma ação — desde $97, entregue em 24h.',
      'Fast, responsive, SEO-ready websites — from $297, delivered in 72h.': 'Websites rápidos, responsivos e prontos para SEO — desde $297, entregues em 72h.',
      'Landing, checkout, upsell and follow-up — from $697, delivered in 72h.': 'Landing, checkout, upsell e acompanhamento — desde $697, entregues em 72h.',
      'Email sequences, lead notifications, booking and payment links — included from $197.': 'Sequências de e-mail, notificações de leads, links de reserva e pagamento — incluídos desde $197.',
      '3, 5 or 7 emails that follow up every lead automatically.': '3, 5 ou 7 e-mails que acompanham cada lead automaticamente.',
      'Calendly booking and Stripe payment links, wired into every page.': 'Reservas Calendly e links de pagamento Stripe, integrados em cada página.',
      'Clean layouts and clear hierarchy that guide the eye to the button.': 'Layouts limpos e hierarquia clara que guiam o olhar para o botão.',
      'Mobile-first, fast loading, semantic HTML and meta tags in every build.': 'Mobile-first, carregamento rápido, HTML semântico e meta tags em cada projeto.',
      'Pricing': 'Preços',
      'No hourly billing, no surprises. Pick a package, I build it, you launch it.': 'Sem cobrança à hora, sem surpresas. Escolha um pacote, eu construo, você lança.',
      'Delivery in 24h': 'Entrega em 24h', 'Delivery in 48h': 'Entrega em 48h', 'Delivery in 72h': 'Entrega em 72h',
      '1 landing page': '1 landing page', 'Mobile-first design': 'Design mobile-first', 'Lead form': 'Formulário de leads', 'Basic SEO': 'SEO básico',
      'Everything in Express': 'Tudo do Express', '3-email sequence': 'Sequência de 3 e-mails', 'Auto-reply + notifications': 'Resposta automática + notificações', 'Booking or payment link': 'Link de reserva ou pagamento',
      'Up to 5 pages': 'Até 5 páginas', 'Lead capture': 'Captação de leads', 'Contact + map': 'Contacto + mapa', 'SEO setup': 'Configuração de SEO',
      'Everything in Starter': 'Tudo do Starter', '5-email sequence': 'Sequência de 5 e-mails', 'Stripe payment link': 'Link de pagamento Stripe', 'Analytics setup': 'Configuração de analytics',
      'Landing + thank-you page': 'Landing + página de agradecimento', 'Calendly booking': 'Reserva Calendly', 'Lead list & tags': 'Lista de leads e etiquetas',
      'Everything in Starter': 'Tudo do Starter', 'Upsell + checkout': 'Upsell + checkout', '7-email sequence': 'Sequência de 7 e-mails', 'Full automation': 'Automação completa',
      'Order Express ↗': 'Pedir Express ↗', 'Order Pro ↗': 'Pedir Pro ↗', 'Order Starter ↗': 'Pedir Starter ↗', 'Order Funnel ↗': 'Pedir Funnel ↗', 'Order Complete ↗': 'Pedir Complete ↗',
      'Who am I': 'Quem sou eu',
      'I turn ideas into landing pages, websites and funnels that feel simple, look sharp and are built to last.': 'Transformo ideias em landing pages, websites e funis que parecem simples, têm um aspeto impecável e são feitos para durar.',
      'Every project starts with curiosity and a lot of questions. I care about the small details most people never notice, because together they’re what make a brand feel right — and what make a visitor click. I’m Marc Paull: developer, designer and AI specialist, working directly with founders, coaches, consultants and small businesses in the US — no account manager, no handoff, no waiting weeks for a first draft.': 'Cada projeto começa com curiosidade e muitas perguntas. Preocupo-me com os pequenos detalhes que a maioria nunca nota, porque juntos são o que faz uma marca parecer certa — e o que faz um visitante clicar. Sou o Marc Paull: programador, designer e especialista em IA, a trabalhar diretamente com fundadores, coaches, consultores e pequenas empresas nos EUA — sem gestor de conta, sem passagens de mão, sem esperar semanas por um primeiro rascunho.',
      'Fixed-price packages': 'Pacotes de preço fixo', 'Delivery time': 'Tempo de entrega', 'Starting price': 'Preço inicial',
      'Start a project ↓': 'Começar um projeto ↓',
      'Questions, answered — before you order.': 'Perguntas respondidas — antes de encomendar.',
      'How fast is delivery, really?': 'Quão rápida é a entrega, na verdade?',
      'Landing Express in 24 hours, Landing Pro in 48 hours, and websites and funnels in 72 hours — counted from a complete brief and payment.': 'Landing Express em 24 horas, Landing Pro em 48 horas, e websites e funis em 72 horas — contados a partir de um briefing completo e do pagamento.',
      'What do I need to provide?': 'O que preciso de fornecer?',
      'Your offer, your logo and brand colors if you have them, and the links for booking or payment. No logo yet? I’ll build with a clean typographic identity.': 'A sua oferta, o seu logótipo e cores da marca, se os tiver, e os links de reserva ou pagamento. Ainda sem logótipo? Construo com uma identidade tipográfica limpa.',
      'Do you write the copy?': 'Escreve os textos?',
      'I structure the copy — headline, benefits, proof and call to action — from your brief. You approve the final wording before launch.': 'Estruturo os textos — título, benefícios, prova e apelo à ação — a partir do seu briefing. Você aprova o texto final antes do lançamento.',
      'What’s not included?': 'O que não está incluído?',
      'Custom e-commerce, apps, ad management and ongoing social media. Those are separate projects — ask me and I’ll tell you honestly if I’m the right person.': 'E-commerce personalizado, apps, gestão de anúncios e redes sociais contínuas. São projetos separados — pergunte-me e digo-lhe honestamente se sou a pessoa certa.',
      'How do I pay?': 'Como pago?',
      'By card or payment link, in USD. Your project starts after payment is confirmed.': 'Por cartão ou link de pagamento, em USD. O seu projeto começa após a confirmação do pagamento.',
      'Let’s work': 'Vamos trabalhar',
      'together': 'juntos',
      'Tell me what you sell and I’ll reply with the best package and a start date — usually within one business day.': 'Diga-me o que vende e respondo com o melhor pacote e uma data de início — normalmente num dia útil.',
      'Your name': 'O seu nome', 'Your email': 'O seu e-mail', 'What do you need?': 'Do que precisa?',
      'Choose a package…': 'Escolha um pacote…', 'Not sure yet — advise me': 'Ainda não sei — aconselhe-me',
      'Tell me about your offer': 'Fale-me da sua oferta',
      'What do you sell, who is it for, and what should the page do?': 'O que vende, para quem é, e o que deve a página fazer?',
      'Send brief ↗': 'Enviar briefing ↗',
      'Sent straight to contact@marcpaull.com — no account needed.': 'Enviado diretamente para contact@marcpaull.com — sem conta necessária.',
      'Sitemap': 'Mapa do site', 'Socials': 'Redes sociais', 'Local time': 'Hora local',
      'Your time': 'A sua hora', 'Marc Paull': 'Marc Paull',
      'Developer · Designer · AI Specialist': 'Programador · Designer · Especialista em IA',
      'Landing pages, websites & sales funnels — USA.': 'Landing pages, websites e funis de vendas — EUA.',
      '© 2026 Marc Paull. All rights reserved. Photos: Unsplash.': '© 2026 Marc Paull. Todos os direitos reservados. Fotos: Unsplash.',
      'Privacy Policy': 'Política de Privacidade', 'Terms of Use': 'Termos de Uso',
      'Designed & built by Marc Paull': 'Desenhado e construído por Marc Paull'
    },
    es: {
      'Work': 'Trabajos', 'Services': 'Servicios', 'Pricing': 'Precios', 'About': 'Sobre mí', 'Contact': 'Contacto',
      'Menu': 'Menú', 'Get in touch': 'Contacto',
      'Available for new projects': 'Disponible para nuevos proyectos',
      'See packages — from $97 ↗': 'Ver paquetes — desde $97 ↗',
      'Portfolio ↓': 'Portafolio ↓',
      'Independent developer, designer & AI specialist. Landing pages, websites and sales funnels for founders who care about the details — and about results.': 'Desarrollador, diseñador y especialista en IA independiente. Landing pages, sitios web y embudos de ventas para fundadores a los que les importan los detalles — y los resultados.',
      'No agency. No waiting weeks. One person, one project, delivered fast.': 'Sin agencia. Sin esperar semanas. Una persona, un proyecto, entregado rápido.',
      'Sales Funnels': 'Embudos de Ventas', 'AI Automation': 'Automatización con IA',
      'Our Packages': 'Nuestros Paquetes', 'All packages': 'Todos los paquetes',
      'Landing + Automation': 'Landing + Automatización',
      'Website + Funnel': 'Sitio web + Embudo', 'Sales Funnel': 'Embudo de Ventas', 'Full Funnel': 'Embudo Completo',
      'Portfolio': 'Portafolio', 'Start a project': 'Empezar un proyecto',
      'Eight examples of the kind of work I deliver. Each one opens on its own page — tell me which ones to replace with your real projects.': 'Ocho ejemplos del tipo de trabajo que entrego. Cada uno se abre en su propia página — dime cuáles reemplazar con tus proyectos reales.',
      'Coach Landing Page': 'Landing Page para Coach', 'Consultant Website': 'Sitio web para Consultor',
      'E-commerce Sales Funnel': 'Embudo de Ventas E-commerce', 'Local Services Website': 'Sitio web para Servicios Locales',
      'SaaS Landing Page': 'Landing Page SaaS', 'Real Estate Website': 'Sitio web Inmobiliario',
      'Fitness Sales Funnel': 'Embudo de Ventas Fitness', 'Agency Sales Funnel': 'Embudo de Ventas para Agencia',
      'Services': 'Servicios',
      'Everything a growing brand needs to show up well, from the first idea to the live site.': 'Todo lo que una marca en crecimiento necesita para presentarse bien, desde la primera idea hasta el sitio en vivo.',
      'AI Automation': 'Automatización con IA', 'Email Sequences': 'Secuencias de Email', 'Booking & Payments': 'Reservas y Pagos',
      'Conversion Design': 'Diseño de Conversión', 'SEO & Speed': 'SEO y Velocidad',
      'One focused page, one offer, one action — from $97, delivered in 24h.': 'Una página enfocada, una oferta, una acción — desde $97, entregada en 24h.',
      'Fast, responsive, SEO-ready websites — from $297, delivered in 72h.': 'Sitios web rápidos, responsivos y listos para SEO — desde $297, entregados en 72h.',
      'Landing, checkout, upsell and follow-up — from $697, delivered in 72h.': 'Landing, checkout, upsell y seguimiento — desde $697, entregados en 72h.',
      'Email sequences, lead notifications, booking and payment links — included from $197.': 'Secuencias de email, notificaciones de leads, enlaces de reserva y pago — incluidos desde $197.',
      '3, 5 or 7 emails that follow up every lead automatically.': '3, 5 o 7 emails que siguen a cada lead automáticamente.',
      'Calendly booking and Stripe payment links, wired into every page.': 'Reservas Calendly y enlaces de pago Stripe, integrados en cada página.',
      'Clean layouts and clear hierarchy that guide the eye to the button.': 'Diseños limpios y jerarquía clara que guían la mirada hacia el botón.',
      'Mobile-first, fast loading, semantic HTML and meta tags in every build.': 'Mobile-first, carga rápida, HTML semántico y meta tags en cada proyecto.',
      'Pricing': 'Precios',
      'No hourly billing, no surprises. Pick a package, I build it, you launch it.': 'Sin cobro por hora, sin sorpresas. Elige un paquete, yo lo construyo, tú lo lanzas.',
      'Delivery in 24h': 'Entrega en 24h', 'Delivery in 48h': 'Entrega en 48h', 'Delivery in 72h': 'Entrega en 72h',
      '1 landing page': '1 landing page', 'Mobile-first design': 'Diseño mobile-first', 'Lead form': 'Formulario de leads', 'Basic SEO': 'SEO básico',
      'Everything in Express': 'Todo lo de Express', '3-email sequence': 'Secuencia de 3 emails', 'Auto-reply + notifications': 'Respuesta automática + notificaciones', 'Booking or payment link': 'Enlace de reserva o pago',
      'Up to 5 pages': 'Hasta 5 páginas', 'Lead capture': 'Captación de leads', 'Contact + map': 'Contacto + mapa', 'SEO setup': 'Configuración de SEO',
      'Everything in Starter': 'Todo lo de Starter', '5-email sequence': 'Secuencia de 5 emails', 'Stripe payment link': 'Enlace de pago Stripe', 'Analytics setup': 'Configuración de analítica',
      'Landing + thank-you page': 'Landing + página de agradecimiento', 'Calendly booking': 'Reserva Calendly', 'Lead list & tags': 'Lista de leads y etiquetas',
      'Everything in Starter': 'Todo lo de Starter', 'Upsell + checkout': 'Upsell + checkout', '7-email sequence': 'Secuencia de 7 emails', 'Full automation': 'Automatización completa',
      'Order Express ↗': 'Pedir Express ↗', 'Order Pro ↗': 'Pedir Pro ↗', 'Order Starter ↗': 'Pedir Starter ↗', 'Order Funnel ↗': 'Pedir Funnel ↗', 'Order Complete ↗': 'Pedir Complete ↗',
      'Who am I': 'Quién soy',
      'I turn ideas into landing pages, websites and funnels that feel simple, look sharp and are built to last.': 'Convierto ideas en landing pages, sitios web y embudos que se sienten simples, se ven impecables y están hechos para durar.',
      'Every project starts with curiosity and a lot of questions. I care about the small details most people never notice, because together they’re what make a brand feel right — and what make a visitor click. I’m Marc Paull: developer, designer and AI specialist, working directly with founders, coaches, consultants and small businesses in the US — no account manager, no handoff, no waiting weeks for a first draft.': 'Cada proyecto empieza con curiosidad y muchas preguntas. Me importan los pequeños detalles que la mayoría nunca nota, porque juntos son lo que hace que una marca se sienta bien — y lo que hace que un visitante haga clic. Soy Marc Paull: desarrollador, diseñador y especialista en IA, trabajando directamente con fundadores, coaches, consultores y pequeñas empresas en EE. UU. — sin gestor de cuenta, sin traspasos, sin esperar semanas por un primer borrador.',
      'Fixed-price packages': 'Paquetes de precio fijo', 'Delivery time': 'Tiempo de entrega', 'Starting price': 'Precio inicial',
      'Start a project ↓': 'Empezar un proyecto ↓',
      'Questions, answered — before you order.': 'Preguntas respondidas — antes de pedir.',
      'How fast is delivery, really?': '¿Qué tan rápida es la entrega, en realidad?',
      'Landing Express in 24 hours, Landing Pro in 48 hours, and websites and funnels in 72 hours — counted from a complete brief and payment.': 'Landing Express en 24 horas, Landing Pro en 48 horas, y sitios web y embudos en 72 horas — contados desde un brief completo y el pago.',
      'What do I need to provide?': '¿Qué necesito proporcionar?',
      'Your offer, your logo and brand colors if you have them, and the links for booking or payment. No logo yet? I’ll build with a clean typographic identity.': 'Tu oferta, tu logo y colores de marca si los tienes, y los enlaces de reserva o pago. ¿Aún sin logo? Construiré con una identidad tipográfica limpia.',
      'Do you write the copy?': '¿Escribes los textos?',
      'I structure the copy — headline, benefits, proof and call to action — from your brief. You approve the final wording before launch.': 'Estructuro los textos — titular, beneficios, prueba y llamada a la acción — a partir de tu brief. Apruebas el texto final antes del lanzamiento.',
      'What’s not included?': '¿Qué no está incluido?',
      'Custom e-commerce, apps, ad management and ongoing social media. Those are separate projects — ask me and I’ll tell you honestly if I’m the right person.': 'E-commerce personalizado, apps, gestión de anuncios y redes sociales continuas. Son proyectos separados — pregúntame y te diré honestamente si soy la persona adecuada.',
      'How do I pay?': '¿Cómo pago?',
      'By card or payment link, in USD. Your project starts after payment is confirmed.': 'Con tarjeta o enlace de pago, en USD. Tu proyecto empieza tras confirmarse el pago.',
      'Let’s work': 'Trabajemos',
      'together': 'juntos',
      'Tell me what you sell and I’ll reply with the best package and a start date — usually within one business day.': 'Dime qué vendes y te responderé con el mejor paquete y una fecha de inicio — normalmente en un día laborable.',
      'Your name': 'Tu nombre', 'Your email': 'Tu email', 'What do you need?': '¿Qué necesitas?',
      'Choose a package…': 'Elige un paquete…', 'Not sure yet — advise me': 'Aún no lo sé — aconséjame',
      'Tell me about your offer': 'Cuéntame sobre tu oferta',
      'What do you sell, who is it for, and what should the page do?': '¿Qué vendes, para quién es y qué debe hacer la página?',
      'Send brief ↗': 'Enviar brief ↗',
      'Sent straight to contact@marcpaull.com — no account needed.': 'Enviado directamente a contact@marcpaull.com — sin cuenta necesaria.',
      'Sitemap': 'Mapa del sitio', 'Socials': 'Redes sociales', 'Local time': 'Hora local',
      'Your time': 'Tu hora',
      'Developer · Designer · AI Specialist': 'Desarrollador · Diseñador · Especialista en IA',
      'Landing pages, websites & sales funnels — USA.': 'Landing pages, sitios web y embudos de ventas — EE. UU.',
      '© 2026 Marc Paull. All rights reserved. Photos: Unsplash.': '© 2026 Marc Paull. Todos los derechos reservados. Fotos: Unsplash.',
      'Privacy Policy': 'Política de Privacidad', 'Terms of Use': 'Términos de Uso',
      'Designed & built by Marc Paull': 'Diseñado y construido por Marc Paull'
    },
    it: {
      'Work': 'Lavori', 'Services': 'Servizi', 'Pricing': 'Prezzi', 'About': 'Chi sono', 'Contact': 'Contatti',
      'Menu': 'Menu', 'Get in touch': 'Contatti',
      'Available for new projects': 'Disponibile per nuovi progetti',
      'See packages — from $97 ↗': 'Vedi i pacchetti — da $97 ↗',
      'Portfolio ↓': 'Portfolio ↓',
      'Independent developer, designer & AI specialist. Landing pages, websites and sales funnels for founders who care about the details — and about results.': 'Sviluppatore, designer e specialista AI indipendente. Landing page, siti web e funnel di vendita per fondatori che curano i dettagli — e i risultati.',
      'No agency. No waiting weeks. One person, one project, delivered fast.': 'Nessuna agenzia. Nessuna attesa di settimane. Una persona, un progetto, consegnato in fretta.',
      'Sales Funnels': 'Funnel di Vendita', 'AI Automation': 'Automazione AI',
      'Our Packages': 'I Nostri Pacchetti', 'All packages': 'Tutti i pacchetti',
      'Landing + Automation': 'Landing + Automazione',
      'Website + Funnel': 'Sito web + Funnel', 'Sales Funnel': 'Funnel di Vendita', 'Full Funnel': 'Funnel Completo',
      'Portfolio': 'Portfolio', 'Start a project': 'Inizia un progetto',
      'Eight examples of the kind of work I deliver. Each one opens on its own page — tell me which ones to replace with your real projects.': 'Otto esempi del tipo di lavoro che consegno. Ognuno si apre nella sua pagina — dimmi quali sostituire con i tuoi progetti reali.',
      'Coach Landing Page': 'Landing Page per Coach', 'Consultant Website': 'Sito web per Consulente',
      'E-commerce Sales Funnel': 'Funnel di Vendita E-commerce', 'Local Services Website': 'Sito web per Servizi Locali',
      'SaaS Landing Page': 'Landing Page SaaS', 'Real Estate Website': 'Sito web Immobiliare',
      'Fitness Sales Funnel': 'Funnel di Vendita Fitness', 'Agency Sales Funnel': 'Funnel di Vendita per Agenzia',
      'Services': 'Servizi',
      'Everything a growing brand needs to show up well, from the first idea to the live site.': 'Tutto ciò di cui un brand in crescita ha bisogno per presentarsi bene, dalla prima idea al sito online.',
      'AI Automation': 'Automazione AI', 'Email Sequences': 'Sequenze Email', 'Booking & Payments': 'Prenotazioni e Pagamenti',
      'Conversion Design': 'Design di Conversione', 'SEO & Speed': 'SEO e Velocità',
      'One focused page, one offer, one action — from $97, delivered in 24h.': 'Una pagina mirata, un’offerta, un’azione — da $97, consegnata in 24h.',
      'Fast, responsive, SEO-ready websites — from $297, delivered in 72h.': 'Siti web veloci, responsive e pronti per la SEO — da $297, consegnati in 72h.',
      'Landing, checkout, upsell and follow-up — from $697, delivered in 72h.': 'Landing, checkout, upsell e follow-up — da $697, consegnati in 72h.',
      'Email sequences, lead notifications, booking and payment links — included from $197.': 'Sequenze email, notifiche lead, link di prenotazione e pagamento — inclusi da $197.',
      '3, 5 or 7 emails that follow up every lead automatically.': '3, 5 o 7 email che seguono ogni lead automaticamente.',
      'Calendly booking and Stripe payment links, wired into every page.': 'Prenotazioni Calendly e link di pagamento Stripe, integrati in ogni pagina.',
      'Clean layouts and clear hierarchy that guide the eye to the button.': 'Layout puliti e gerarchia chiara che guidano lo sguardo verso il pulsante.',
      'Mobile-first, fast loading, semantic HTML and meta tags in every build.': 'Mobile-first, caricamento veloce, HTML semantico e meta tag in ogni progetto.',
      'Pricing': 'Prezzi',
      'No hourly billing, no surprises. Pick a package, I build it, you launch it.': 'Niente tariffa oraria, niente sorprese. Scegli un pacchetto, io lo costruisco, tu lo lanci.',
      'Delivery in 24h': 'Consegna in 24h', 'Delivery in 48h': 'Consegna in 48h', 'Delivery in 72h': 'Consegna in 72h',
      '1 landing page': '1 landing page', 'Mobile-first design': 'Design mobile-first', 'Lead form': 'Modulo lead', 'Basic SEO': 'SEO di base',
      'Everything in Express': 'Tutto di Express', '3-email sequence': 'Sequenza di 3 email', 'Auto-reply + notifications': 'Risposta automatica + notifiche', 'Booking or payment link': 'Link di prenotazione o pagamento',
      'Up to 5 pages': 'Fino a 5 pagine', 'Lead capture': 'Acquisizione lead', 'Contact + map': 'Contatti + mappa', 'SEO setup': 'Configurazione SEO',
      'Everything in Starter': 'Tutto di Starter', '5-email sequence': 'Sequenza di 5 email', 'Stripe payment link': 'Link di pagamento Stripe', 'Analytics setup': 'Configurazione analytics',
      'Landing + thank-you page': 'Landing + pagina di ringraziamento', 'Calendly booking': 'Prenotazione Calendly', 'Lead list & tags': 'Lista lead e tag',
      'Everything in Starter': 'Tutto di Starter', 'Upsell + checkout': 'Upsell + checkout', '7-email sequence': 'Sequenza di 7 email', 'Full automation': 'Automazione completa',
      'Order Express ↗': 'Ordina Express ↗', 'Order Pro ↗': 'Ordina Pro ↗', 'Order Starter ↗': 'Ordina Starter ↗', 'Order Funnel ↗': 'Ordina Funnel ↗', 'Order Complete ↗': 'Ordina Complete ↗',
      'Who am I': 'Chi sono',
      'I turn ideas into landing pages, websites and funnels that feel simple, look sharp and are built to last.': 'Trasformo le idee in landing page, siti web e funnel che sembrano semplici, hanno un aspetto impeccabile e sono fatti per durare.',
      'Every project starts with curiosity and a lot of questions. I care about the small details most people never notice, because together they’re what make a brand feel right — and what make a visitor click. I’m Marc Paull: developer, designer and AI specialist, working directly with founders, coaches, consultants and small businesses in the US — no account manager, no handoff, no waiting weeks for a first draft.': 'Ogni progetto inizia con curiosità e tante domande. Mi preoccupo dei piccoli dettagli che la maggior parte delle persone non nota mai, perché insieme sono ciò che fa sembrare giusto un brand — e ciò che fa cliccare un visitatore. Sono Marc Paull: sviluppatore, designer e specialista AI, lavoro direttamente con fondatori, coach, consulenti e piccole imprese negli USA — nessun account manager, nessun passaggio di mano, nessuna attesa di settimane per una prima bozza.',
      'Fixed-price packages': 'Pacchetti a prezzo fisso', 'Delivery time': 'Tempo di consegna', 'Starting price': 'Prezzo iniziale',
      'Start a project ↓': 'Inizia un progetto ↓',
      'Questions, answered — before you order.': 'Domande con risposta — prima di ordinare.',
      'How fast is delivery, really?': 'Quanto è veloce la consegna, davvero?',
      'Landing Express in 24 hours, Landing Pro in 48 hours, and websites and funnels in 72 hours — counted from a complete brief and payment.': 'Landing Express in 24 ore, Landing Pro in 48 ore, e siti web e funnel in 72 ore — contati da un brief completo e dal pagamento.',
      'What do I need to provide?': 'Cosa devo fornire?',
      'Your offer, your logo and brand colors if you have them, and the links for booking or payment. No logo yet? I’ll build with a clean typographic identity.': 'La tua offerta, il tuo logo e i colori del brand se li hai, e i link per prenotazioni o pagamenti. Ancora senza logo? Costruirò con un’identità tipografica pulita.',
      'Do you write the copy?': 'Scrivi tu i testi?',
      'I structure the copy — headline, benefits, proof and call to action — from your brief. You approve the final wording before launch.': 'Strutturo i testi — titolo, vantaggi, prova e invito all’azione — dal tuo brief. Approvi il testo finale prima del lancio.',
      'What’s not included?': 'Cosa non è incluso?',
      'Custom e-commerce, apps, ad management and ongoing social media. Those are separate projects — ask me and I’ll tell you honestly if I’m the right person.': 'E-commerce personalizzato, app, gestione annunci e social media continui. Sono progetti separati — chiedimi e ti dirò onestamente se sono la persona giusta.',
      'How do I pay?': 'Come pago?',
      'By card or payment link, in USD. Your project starts after payment is confirmed.': 'Con carta o link di pagamento, in USD. Il tuo progetto inizia dopo la conferma del pagamento.',
      'Let’s work': 'Lavoriamo',
      'together': 'insieme',
      'Tell me what you sell and I’ll reply with the best package and a start date — usually within one business day.': 'Dimmi cosa vendi e ti risponderò con il pacchetto migliore e una data di inizio — di solito entro un giorno lavorativo.',
      'Your name': 'Il tuo nome', 'Your email': 'La tua email', 'What do you need?': 'Di cosa hai bisogno?',
      'Choose a package…': 'Scegli un pacchetto…', 'Not sure yet — advise me': 'Non sono ancora sicuro — consigliami',
      'Tell me about your offer': 'Parlami della tua offerta',
      'What do you sell, who is it for, and what should the page do?': 'Cosa vendi, per chi è e cosa deve fare la pagina?',
      'Send brief ↗': 'Invia brief ↗',
      'Sent straight to contact@marcpaull.com — no account needed.': 'Inviato direttamente a contact@marcpaull.com — nessun account necessario.',
      'Sitemap': 'Mappa del sito', 'Socials': 'Social', 'Local time': 'Ora locale',
      'Your time': 'La tua ora',
      'Developer · Designer · AI Specialist': 'Sviluppatore · Designer · Specialista AI',
      'Landing pages, websites & sales funnels — USA.': 'Landing page, siti web e funnel di vendita — USA.',
      '© 2026 Marc Paull. All rights reserved. Photos: Unsplash.': '© 2026 Marc Paull. Tutti i diritti riservati. Foto: Unsplash.',
      'Privacy Policy': 'Informativa sulla Privacy', 'Terms of Use': 'Termini di Utilizzo',
      'Designed & built by Marc Paull': 'Progettato e realizzato da Marc Paull'
    },
    de: {
      'Work': 'Arbeiten', 'Services': 'Leistungen', 'Pricing': 'Preise', 'About': 'Über mich', 'Contact': 'Kontakt',
      'Menu': 'Menü', 'Get in touch': 'Kontakt',
      'Available for new projects': 'Verfügbar für neue Projekte',
      'See packages — from $97 ↗': 'Pakete ansehen — ab $97 ↗',
      'Portfolio ↓': 'Portfolio ↓',
      'Independent developer, designer & AI specialist. Landing pages, websites and sales funnels for founders who care about the details — and about results.': 'Unabhängiger Entwickler, Designer und KI-Spezialist. Landingpages, Websites und Sales-Funnel für Gründer, denen Details — und Ergebnisse — wichtig sind.',
      'No agency. No waiting weeks. One person, one project, delivered fast.': 'Keine Agentur. Kein wochenlanges Warten. Eine Person, ein Projekt, schnell geliefert.',
      'Sales Funnels': 'Sales-Funnel', 'AI Automation': 'KI-Automatisierung',
      'Our Packages': 'Unsere Pakete', 'All packages': 'Alle Pakete',
      'Landing + Automation': 'Landing + Automatisierung',
      'Website + Funnel': 'Website + Funnel', 'Sales Funnel': 'Sales-Funnel', 'Full Funnel': 'Kompletter Funnel',
      'Portfolio': 'Portfolio', 'Start a project': 'Projekt starten',
      'Eight examples of the kind of work I deliver. Each one opens on its own page — tell me which ones to replace with your real projects.': 'Acht Beispiele für die Art von Arbeit, die ich liefere. Jedes öffnet sich auf einer eigenen Seite — sag mir, welche ich durch deine echten Projekte ersetzen soll.',
      'Coach Landing Page': 'Landingpage für Coaches', 'Consultant Website': 'Website für Berater',
      'E-commerce Sales Funnel': 'E-Commerce Sales-Funnel', 'Local Services Website': 'Website für lokale Dienstleister',
      'SaaS Landing Page': 'SaaS-Landingpage', 'Real Estate Website': 'Immobilien-Website',
      'Fitness Sales Funnel': 'Fitness Sales-Funnel', 'Agency Sales Funnel': 'Agentur Sales-Funnel',
      'Services': 'Leistungen',
      'Everything a growing brand needs to show up well, from the first idea to the live site.': 'Alles, was eine wachsende Marke braucht, um gut aufzutreten — von der ersten Idee bis zur live Website.',
      'AI Automation': 'KI-Automatisierung', 'Email Sequences': 'E-Mail-Sequenzen', 'Booking & Payments': 'Buchungen & Zahlungen',
      'Conversion Design': 'Conversion-Design', 'SEO & Speed': 'SEO & Geschwindigkeit',
      'One focused page, one offer, one action — from $97, delivered in 24h.': 'Eine fokussierte Seite, ein Angebot, eine Aktion — ab $97, geliefert in 24h.',
      'Fast, responsive, SEO-ready websites — from $297, delivered in 72h.': 'Schnelle, responsive, SEO-fertige Websites — ab $297, geliefert in 72h.',
      'Landing, checkout, upsell and follow-up — from $697, delivered in 72h.': 'Landing, Checkout, Upsell und Follow-up — ab $697, geliefert in 72h.',
      'Email sequences, lead notifications, booking and payment links — included from $197.': 'E-Mail-Sequenzen, Lead-Benachrichtigungen, Buchungs- und Zahlungslinks — ab $197 inklusive.',
      '3, 5 or 7 emails that follow up every lead automatically.': '3, 5 oder 7 E-Mails, die jeden Lead automatisch nachfassen.',
      'Calendly booking and Stripe payment links, wired into every page.': 'Calendly-Buchungen und Stripe-Zahlungslinks, in jede Seite integriert.',
      'Clean layouts and clear hierarchy that guide the eye to the button.': 'Klare Layouts und deutliche Hierarchie, die den Blick zum Button führen.',
      'Mobile-first, fast loading, semantic HTML and meta tags in every build.': 'Mobile-first, schnelles Laden, semantisches HTML und Meta-Tags in jedem Projekt.',
      'Pricing': 'Preise',
      'No hourly billing, no surprises. Pick a package, I build it, you launch it.': 'Keine Abrechnung nach Stunden, keine Überraschungen. Wähle ein Paket, ich baue es, du startest es.',
      'Delivery in 24h': 'Lieferung in 24h', 'Delivery in 48h': 'Lieferung in 48h', 'Delivery in 72h': 'Lieferung in 72h',
      '1 landing page': '1 Landingpage', 'Mobile-first design': 'Mobile-first-Design', 'Lead form': 'Lead-Formular', 'Basic SEO': 'Basis-SEO',
      'Everything in Express': 'Alles aus Express', '3-email sequence': '3-E-Mail-Sequenz', 'Auto-reply + notifications': 'Auto-Antwort + Benachrichtigungen', 'Booking or payment link': 'Buchungs- oder Zahlungslink',
      'Up to 5 pages': 'Bis zu 5 Seiten', 'Lead capture': 'Lead-Erfassung', 'Contact + map': 'Kontakt + Karte', 'SEO setup': 'SEO-Einrichtung',
      'Everything in Starter': 'Alles aus Starter', '5-email sequence': '5-E-Mail-Sequenz', 'Stripe payment link': 'Stripe-Zahlungslink', 'Analytics setup': 'Analytics-Einrichtung',
      'Landing + thank-you page': 'Landing + Dankeseite', 'Calendly booking': 'Calendly-Buchung', 'Lead list & tags': 'Lead-Liste & Tags',
      'Everything in Starter': 'Alles aus Starter', 'Upsell + checkout': 'Upsell + Checkout', '7-email sequence': '7-E-Mail-Sequenz', 'Full automation': 'Volle Automatisierung',
      'Order Express ↗': 'Express bestellen ↗', 'Order Pro ↗': 'Pro bestellen ↗', 'Order Starter ↗': 'Starter bestellen ↗', 'Order Funnel ↗': 'Funnel bestellen ↗', 'Order Complete ↗': 'Complete bestellen ↗',
      'Who am I': 'Wer ich bin',
      'I turn ideas into landing pages, websites and funnels that feel simple, look sharp and are built to last.': 'Ich verwandle Ideen in Landingpages, Websites und Funnel, die einfach wirken, scharf aussehen und lange halten.',
      'Every project starts with curiosity and a lot of questions. I care about the small details most people never notice, because together they’re what make a brand feel right — and what make a visitor click. I’m Marc Paull: developer, designer and AI specialist, working directly with founders, coaches, consultants and small businesses in the US — no account manager, no handoff, no waiting weeks for a first draft.': 'Jedes Projekt beginnt mit Neugier und vielen Fragen. Mir sind die kleinen Details wichtig, die die meisten nie bemerken, denn zusammen machen sie eine Marke stimmig — und bringen Besucher zum Klicken. Ich bin Marc Paull: Entwickler, Designer und KI-Spezialist, arbeite direkt mit Gründern, Coaches, Beratern und kleinen Unternehmen in den USA — kein Account Manager, keine Übergaben, kein wochenlanges Warten auf einen ersten Entwurf.',
      'Fixed-price packages': 'Festpreis-Pakete', 'Delivery time': 'Lieferzeit', 'Starting price': 'Einstiegspreis',
      'Start a project ↓': 'Projekt starten ↓',
      'Questions, answered — before you order.': 'Fragen beantwortet — vor der Bestellung.',
      'How fast is delivery, really?': 'Wie schnell ist die Lieferung wirklich?',
      'Landing Express in 24 hours, Landing Pro in 48 hours, and websites and funnels in 72 hours — counted from a complete brief and payment.': 'Landing Express in 24 Stunden, Landing Pro in 48 Stunden, und Websites und Funnel in 72 Stunden — gezählt ab vollständigem Briefing und Zahlung.',
      'What do I need to provide?': 'Was muss ich bereitstellen?',
      'Your offer, your logo and brand colors if you have them, and the links for booking or payment. No logo yet? I’ll build with a clean typographic identity.': 'Dein Angebot, dein Logo und Markenfarben, falls vorhanden, und die Links für Buchung oder Zahlung. Noch kein Logo? Ich baue mit einer sauberen typografischen Identität.',
      'Do you write the copy?': 'Schreibst du die Texte?',
      'I structure the copy — headline, benefits, proof and call to action — from your brief. You approve the final wording before launch.': 'Ich strukturiere die Texte — Headline, Vorteile, Beweise und Call-to-Action — aus deinem Briefing. Du genehmigst den finalen Wortlaut vor dem Launch.',
      'What’s not included?': 'Was ist nicht enthalten?',
      'Custom e-commerce, apps, ad management and ongoing social media. Those are separate projects — ask me and I’ll tell you honestly if I’m the right person.': 'Individueller E-Commerce, Apps, Anzeigenmanagement und laufende Social Media. Das sind separate Projekte — frag mich und ich sage dir ehrlich, ob ich der Richtige bin.',
      'How do I pay?': 'Wie bezahle ich?',
      'By card or payment link, in USD. Your project starts after payment is confirmed.': 'Per Karte oder Zahlungslink, in USD. Dein Projekt startet nach bestätigter Zahlung.',
      'Let’s work': 'Lass uns',
      'together': 'zusammenarbeiten',
      'Tell me what you sell and I’ll reply with the best package and a start date — usually within one business day.': 'Sag mir, was du verkaufst, und ich antworte mit dem besten Paket und einem Startdatum — normalerweise innerhalb eines Werktages.',
      'Your name': 'Dein Name', 'Your email': 'Deine E-Mail', 'What do you need?': 'Was brauchst du?',
      'Choose a package…': 'Wähle ein Paket…', 'Not sure yet — advise me': 'Noch unsicher — berate mich',
      'Tell me about your offer': 'Erzähl mir von deinem Angebot',
      'What do you sell, who is it for, and what should the page do?': 'Was verkaufst du, für wen ist es, und was soll die Seite tun?',
      'Send brief ↗': 'Brief senden ↗',
      'Sent straight to contact@marcpaull.com — no account needed.': 'Direkt an contact@marcpaull.com gesendet — kein Konto nötig.',
      'Sitemap': 'Sitemap', 'Socials': 'Social Media', 'Local time': 'Ortszeit',
      'Your time': 'Deine Zeit',
      'Developer · Designer · AI Specialist': 'Entwickler · Designer · KI-Spezialist',
      'Landing pages, websites & sales funnels — USA.': 'Landingpages, Websites & Sales-Funnel — USA.',
      '© 2026 Marc Paull. All rights reserved. Photos: Unsplash.': '© 2026 Marc Paull. Alle Rechte vorbehalten. Fotos: Unsplash.',
      'Privacy Policy': 'Datenschutzerklärung', 'Terms of Use': 'Nutzungsbedingungen',
      'Designed & built by Marc Paull': 'Designt & gebaut von Marc Paull'
    }
  };

  var COUNTRY_LANG = { PT: 'pt-PT', ES: 'es', IT: 'it', DE: 'de', AT: 'de', CH: 'de' };
  var currentLang = 'en';

  function applyLang(lang) {
    currentLang = lang;
    var dict = T[lang];
    if (!dict) { currentLang = 'en'; dict = null; }
    // Restore the original English text of every text node first,
    // then translate — so switching languages never translates a
    // translation, even for headings that mix text and <span>s.
    originalText.forEach(function (orig, node) { node.nodeValue = orig; });
    if (dict) {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var txt = node.nodeValue;
        var key = txt.trim();
        if (dict[key] && node.parentElement && !['SCRIPT', 'STYLE', 'OPTION'].includes(node.parentElement.tagName)) {
          node.nodeValue = txt.replace(key, dict[key]);
        }
      });
      // <option> labels and placeholders
      document.querySelectorAll('option').forEach(function (opt) {
        var key = opt.textContent.trim();
        if (dict[key]) opt.textContent = dict[key];
      });
      document.querySelectorAll('[placeholder]').forEach(function (el) {
        var key = el.getAttribute('placeholder');
        if (dict[key]) el.setAttribute('placeholder', dict[key]);
      });
    }
    document.documentElement.lang = lang === 'pt-PT' ? 'pt-PT' : lang;
    var sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
  }

  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem('marcpaull-lang'); } catch (e) {}
    if (saved && T[saved]) { applyLang(saved); return; }
    fetch('https://ipapi.co/country_code/', { cache: 'no-store' })
      .then(function (r) { return r.text(); })
      .then(function (code) {
        var lang = COUNTRY_LANG[(code || '').trim().toUpperCase()];
        if (lang) { applyLang(lang); return; }
        throw new Error('no mapping');
      })
      .catch(function () {
        var nav = (navigator.language || 'en').replace('_', '-');
        if (T[nav]) applyLang(nav);
        else if (nav.indexOf('pt') === 0) applyLang('pt-PT');
        else if (nav.indexOf('es') === 0) applyLang('es');
        else if (nav.indexOf('it') === 0) applyLang('it');
        else if (nav.indexOf('de') === 0) applyLang('de');
        else applyLang('en');
      });
  }

  // Snapshot every text node's English original at load.
  var originalText = new Map();
  (function () {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    while (walker.nextNode()) originalText.set(walker.currentNode, walker.currentNode.nodeValue);
  })();

  var langSelect = document.getElementById('langSelect');
  if (langSelect) {
    langSelect.addEventListener('change', function () {
      var lang = langSelect.value;
      try { localStorage.setItem('marcpaull-lang', lang); } catch (e) {}
      applyLang(lang);
    });
  }
  detectLang();
})();
