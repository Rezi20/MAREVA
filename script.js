(() => {
  'use strict';
  /* ============ SETTINGS — edit these before publishing ============ */
  const CONFIG = {
    email: 'hello@mareva.al',      // where enquiries go (mailto fallback)
    whatsapp: '355673969737',                  // international number, digits only, e.g. '355XXXXXXXXX'. Empty = WhatsApp buttons hidden
    formEndpoint: '',              // optional: Formspree / Getform / your API URL. Empty = opens the visitor's email app
    translationEndpoint: '',     // optional server-side batch translation endpoint; see README
    currency: '€',
    slots: ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00'], // booking times (Albania time)
    bookingDays: 7
  };
  /* Indicative price ranges used by the calculator (in CONFIG.currency). Replace with your real numbers. */
  const PRICE = { web: [500, 1500], shop: [1500, 4000], crm: [1200, 3500], auto: [400, 1500], plat: [3000, 9000], brand: [300, 1200] };
  const ADD = { booking: [150, 400], pay: [200, 500], blog: [100, 300], integ: [200, 800] };
  const EXTRA_PAGE = [30, 60], EXTRA_LANG = 0.15, RUSH = 0.2, CARE = [60, 150];

  /* ============ helpers ============ */
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = 'en'; try { const s = localStorage.getItem('mareva-lang'); if (s === 'sq' || s === 'en') lang = s } catch (e) { }
  const L = a => a[lang === 'sq' ? 1 : 0];
  let ready = false; const rv = () => ready ? 'reveal visible' : 'reveal';
  const money = n => CONFIG.currency + n.toLocaleString('en-US');

  /* ============ translations (static text) ============ */
  const T = {
    title: ["MAREVA — Digital, made purposeful.", "MAREVA — Dixhital, me qëllim."],
    nav_services: ["Services", "Shërbimet"], nav_industries: ["Industries", "Industritë"], nav_work: ["Our work", "Punët tona"], nav_pricing: ["Pricing", "Çmimet"], nav_about: ["About us", "Rreth nesh"], nav_contact: ["Contact us", "Kontakti"], nav_cta: ["Get a quote ↗", "Merr një ofertë ↗"],
    h_eyebrow: ["Websites · Systems · Digital experiences", "Faqe web · Sisteme · Përvoja dixhitale"], h1a: ["Make your business work", "Bëje biznesin tënd të punojë"],
    h_copy: ["We bring your business online with thoughtful design, powerful websites and digital systems that make everyday work simpler.", "E sjellim biznesin tënd online me dizajn të kujdesshëm, faqe web të fuqishme dhe sisteme dixhitale që e thjeshtojnë punën e përditshme."],
    h_b1: ["Let's build something ↗", "Të ndërtojmë diçka ↗"], h_b2: ["Explore our work", "Shiko punët tona"], h_note: ["WEB DESIGN · AUTOMATION · DIGITAL PLATFORMS", "DIZAJN WEB · AUTOMATIZIM · PLATFORMA DIXHITALE"],
    tr_label: ["One digital partner, many possibilities", "Një partner dixhital, shumë mundësi"], tr1: ["WEBSITES", "FAQE WEB"], tr2: ["AUTOMATION", "AUTOMATIZIM"], tr3: ["CRM & PLATFORMS", "CRM & PLATFORMA"], tr4: ["BRANDING", "BRANDING"], tr5: ["DESIGN", "DIZAJN"],
    sv_k: ["What we do", "Çfarë bëjmë"], sv_h: ["Digital tools that move your business forward.", "Mjete dixhitale që çojnë biznesin tënd përpara."], sv_p: ["From a first online presence to connected business operations, we design and build around the way your business works.", "Nga prania e parë online te operacionet e lidhura të biznesit, ne dizajnojmë dhe ndërtojmë sipas mënyrës se si punon biznesi yt."], more: ["Learn more", "Shiko më shumë"],
    ind_k: ["Who we work with", "Me kë punojmë"], ind_h: ["Built around your industry.", "Ndërtuar rreth industrisë tënde."], ind_p: ["Pick your sector to see what a tailored website or system could include.", "Zgjidh sektorin për të parë çfarë mund të përfshijë një faqe ose sistem i përshtatur."], ind_cta: ["Plan this for my business ↗", "Planifikoje për biznesin tim ↗"],
    wk_k: ["Selected concepts", "Koncepte të zgjedhura"], wk_h: ["Ideas brought to the screen.", "Ide të sjella në ekran."], wk_p: ["A glimpse at the kinds of digital experiences we can create. These are illustrative concept previews, not client case studies.", "Një vështrim i llojeve të përvojave dixhitale që mund të krijojmë. Këto janë parapamje konceptuale ilustruese, jo studime rastesh klientësh."],
    f_all: ["All work", "Të gjitha"], f_web: ["Websites", "Faqe web"], f_plat: ["Platforms", "Platforma"], f_brand: ["Brand & design", "Brand & dizajn"], wk_note: ["Want to see a concept for your industry?", "Dëshiron të shohësh një koncept për industrinë tënde?"], wk_link: ["Let's discuss your project →", "Të diskutojmë projektin tënd →"],
    proj_k: ["Concept", "Koncept"], feat: ["Typical features", "Funksionalitete tipike"], proj_cta: ["Discuss a similar concept ↗", "Diskutojmë një koncept të ngjashëm ↗"], visit_page: ["Visit page", "Vizito faqen"],
    ap_k: ["Our approach", "Qasja jonë"], ap_h: ["Clear thinking. Thoughtful building.", "Mendim i qartë. Ndërtim i kujdesshëm."], ap_p: ["No unnecessary complexity. We work with you to understand the challenge, agree on the right solution and deliver something useful.", "Pa kompleksitet të panevojshëm. Punojmë me ty për të kuptuar sfidën, për të rënë dakord për zgjidhjen e duhur dhe për të dorëzuar diçka të dobishme."], ap_b: ["Talk through an idea ↗", "Bisedojmë për një ide ↗"],
    pc_k: ["Pricing", "Çmimet"], pc_h: ["The right scope for your next step.", "Shtrirja e duhur për hapin tjetër."], pc_p: ["Every business is different. These starting points help frame the conversation; final quotes depend on features, content and integrations.", "Çdo biznes është ndryshe. Këto pika nisjeje ndihmojnë të orientohemi; ofertat përfundimtare varen nga funksionalitetet, përmbajtja dhe integrimet."], pc_note: ["Need design-only work, maintenance or a small automation? We can scope individual services too.", "Të duhet vetëm dizajn, mirëmbajtje apo një automatizim i vogël? Mund të ofrojmë edhe shërbime individuale."], pc_btn: ["Estimate", "Vlerëso"],
    qt_k: ["Quote calculator", "Kalkulatori i ofertës"], qt_h: ["Get an instant estimate.", "Merr një vlerësim të menjëhershëm."], qt_p: ["Answer a few questions to understand the likely project scope and what may affect the investment. We will discuss the final quote with you.", "Përgjigju disa pyetjeve për të kuptuar shtrirjen e mundshme të projektit dhe faktorët që ndikojnë në investim. Ofertën përfundimtare do ta diskutojmë së bashku."],
    ab_k1: ["A little about Mareva", "Pak për Mareva"], ab_h3: ["Technology should make business feel simpler.", "Teknologjia duhet ta bëjë biznesin më të thjeshtë."], ab_p1: ["We combine design and practical technology to create digital experiences that feel clear, useful and ready to grow.", "Bashkojmë dizajnin dhe teknologjinë praktike për të krijuar përvoja dixhitale të qarta, të dobishme dhe gati për t'u rritur."], ab_k2: ["About us", "Rreth nesh"], ab_h2: ["More than a website. A better way to work.", "Më shumë se një faqe web. Një mënyrë më e mirë për të punuar."],
    ab_p2: ["MAREVA is a digital studio for businesses that want to build a stronger online presence and make better use of technology. We bring websites, design, automation, CRM and digital platforms together under one roof.", "MAREVA është një studio dixhitale për biznese që duan një prani më të fortë online dhe një përdorim më të mirë të teknologjisë. Bashkojmë faqet web, dizajnin, automatizimin, CRM-në dhe platformat dixhitale nën një çati."],
    ab_p3: ["Whether you're starting from scratch or improving the systems you already use, we focus on solutions that fit your goals—not technology for its own sake.", "Qoftë nëse nisni nga zero apo po përmirësoni sistemet që përdorni, fokusi ynë janë zgjidhjet që i përshtaten qëllimeve tuaja, jo teknologjia vetëm për vete."],
    ab_p4: ["Our work starts with listening: understanding how your team operates, where customers need a clearer experience and which small improvements can make a meaningful difference. From the first conversation to launch, we keep the process collaborative, transparent and focused on outcomes.", "Puna jonë nis duke dëgjuar: kuptojmë si funksionon ekipi yt, ku klientët kanë nevojë për një përvojë më të qartë dhe cilat përmirësime mund të bëjnë ndryshim. Nga biseda e parë deri në publikim, procesi ynë mbetet bashkëpunues, transparent dhe i përqendruar te rezultatet."],
    ab_p5: ["We believe good digital work should feel considered, dependable and easy to use. The result is not just a polished online presence, but a practical foundation your business can build on.", "Besojmë se puna e mirë dixhitale duhet të jetë e menduar, e besueshme dhe e lehtë për t'u përdorur. Rezultati nuk është vetëm një prani online e kuruar, por një bazë praktike mbi të cilën biznesi yt mund të zhvillohet."], ab_v1: ["Purposeful design", "Dizajn me qëllim"], ab_v2: ["Practical technology", "Teknologji praktike"], ab_v3: ["Built to evolve", "Ndërtuar për t'u zhvilluar"],
    fq_k: ["Good to know", "Mirë për t'u ditur"], fq_h: ["Frequently asked questions.", "Pyetje të shpeshta."], fq_p: ["A few quick answers to help you understand how we work.", "Disa përgjigje të shpejta që të kuptosh si punojmë."], fq_search: ["Search questions…", "Kërko pyetje…"], fq_none: ["No matching questions.", "Nuk u gjet asnjë pyetje."], fq_ask: ["Ask us directly →", "Na pyet drejtpërdrejt →"],
    cta_k: ["Your next step", "Hapi yt i radhës"], cta_h: ["Have an idea? Let's make it work.", "Ke një ide? Ta bëjmë realitet."], cta_p: ["Tell us what your business needs. We'll help you find the right digital solution.", "Na trego çfarë i duhet biznesit tënd. Do të të ndihmojmë të gjesh zgjidhjen e duhur dixhitale."], cta_b: ["Start a conversation ↗", "Nis një bisedë ↗"],
    ct_k: ["Contact us", "Kontakti"], ct_h: ["Let's talk about what you're building.", "Të flasim për atë që po ndërton."], ct_p: ["Share a little about your business and what you'd like to improve. We'll take it from there.", "Na trego pak për biznesin tënd dhe çfarë dëshiron të përmirësosh. Të tjerat i marrim ne."],
    ct_detail: ["MAREVA · DIGITAL STUDIO<br>Based in Albania · Working with businesses everywhere<br>English & Albanian", "MAREVA · STUDIO DIXHITALE<br>Me bazë në Shqipëri · Punojmë me biznese kudo<br>Anglisht & Shqip"],
    tab_msg: ["Send a message", "Dërgo mesazh"], tab_book: ["Book a free call", "Rezervo një thirrje falas"], l_name: ["Your name", "Emri yt"], l_email: ["Email address", "Adresa e email-it"], l_phone: ["Phone (optional)", "Telefon (opsional)"], l_biz: ["Business name (optional)", "Emri i biznesit (opsional)"], l_service: ["What are you interested in?", "Çfarë të intereson?"], l_msg: ["Tell us about your project", "Na trego për projektin tënd"], ph_name: ["Name", "Emri"], ph_msg: ["What would you like to build or improve?", "Çfarë dëshiron të ndërtosh ose të përmirësosh?"], btn_email: ["Send by email ↗", "Dërgo me email ↗"], btn_wa: ["Send on WhatsApp", "Dërgo në WhatsApp"],
    note_mail: ["This form opens your email app with your message ready to send. This website does not store your details.", "Ky formular hap aplikacionin e email-it me mesazhin gati për dërgim. Kjo faqe nuk i ruan të dhënat e tua."], note_api: ["Your message is sent securely to our team.", "Mesazhi yt dërgohet në mënyrë të sigurt te ekipi ynë."],
    bk_day: ["Pick a day", "Zgjidh një ditë"], bk_time: ["Pick a time (Albania time)", "Zgjidh orarin (ora e Shqipërisë)"], bk_topic: ["What do you want to discuss?", "Çfarë dëshiron të diskutosh?"], bk_btn: ["Request this slot ↗", "Kërko këtë orar ↗"], bk_note: ["A short, free conversation. We confirm your slot by reply.", "Një bisedë e shkurtër dhe falas. Orarin e konfirmojmë me përgjigje."],
    ft_p: ["Websites, automation, digital platforms and design for businesses ready to move forward.", "Faqe web, automatizim, platforma dixhitale dhe dizajn për biznese që janë gati të ecin përpara."], ft_c1: ["Explore", "Eksploro"], ft_c2: ["Services", "Shërbimet"], ft_c3: ["Connect", "Lidhu"], ft_web: ["Website development", "Zhvillim faqesh web"], ft_auto: ["Business automation", "Automatizim biznesi"], ft_plat: ["Digital platforms", "Platforma dixhitale"], ft_crm: ["CRM solutions", "Zgjidhje CRM"], ft_design: ["Brand & visual design", "Brand dhe dizajn vizual"], ft_support: ["Ongoing support", "Mbështetje e vazhdueshme"], ft_start: ["Start a project", "Nis një projekt"], ft_instagram: ["Instagram", "Instagram"], ft_rights: ["All rights reserved.", "Të gjitha të drejtat e rezervuara."], ft_tag: ["Digital, made purposeful.", "Dixhital, me qëllim."],
    svc_k: ["Service", "Shërbim"], incl: ["What's included", "Çfarë përfshihet"], svc_info: ["More info", "Më shumë informacion"],
    q1t: ["What do you need?", "Çfarë të duhet?"], q1s: ["Select one or more. You can change this anytime.", "Zgjidh një ose më shumë. Mund ta ndryshosh në çdo kohë."], q2t: ["Customise the scope", "Përshtat shtrirjen"], q2s: ["Tell us a bit more so the estimate fits your project.", "Na trego pak më shumë që vlerësimi t'i përshtatet projektit."], q3t: ["Almost there", "Pothuajse mbarove"], q3s: ["Leave your details and we'll reply with a clear proposal.", "Lër të dhënat e tua dhe do të të përgjigjemi me një propozim të qartë."], plan_selected: ["Selected plan", "Paketa e zgjedhur"], plan_adjust: ["You can adjust the included services and scope below.", "Mund t'i përshtasësh shërbimet e përfshira dhe shtrirjen më poshtë."],
    next: ["Continue", "Vazhdo"], back: ["Back", "Mbrapa"], q_pages: ["Number of pages", "Numri i faqeve"], q_langs: ["Languages", "Gjuhët"], q_feat: ["Extra features", "Funksionalitete shtesë"], q_time: ["Timeline", "Afati"], q_std: ["Standard", "Standard"], q_rush: ["Faster (+20%)", "Më shpejt (+20%)"], q_care: ["Monthly care & support", "Mirëmbajtje dhe mbështetje mujore"], q_care_h: ["Updates, backups, small improvements", "Përditësime, kopje rezervë, përmirësime të vogla"], pages_u: ["pages", "faqe"],
    est_t: ["Project scope guide", "Udhëzues për shtrirjen e projektit"], est_none: ["Choose a service to see guidance", "Zgjidh një shërbim për të parë udhëzimin"], est_note: ["This is a scope guide, not a price or quote. The final proposal depends on your content, integrations, design needs and project goals.", "Ky është udhëzues për shtrirjen, jo çmim apo ofertë. Propozimi përfundimtar varet nga përmbajtja, integrimet, nevojat e dizajnit dhe qëllimet e projektit."], est_month: ["Monthly support selected", "Është zgjedhur mbështetja mujore"], est_reset: ["Start over", "Fillo nga e para"], hint_starter: ["A focused starting project", "Projekt fillestar me fokus të qartë"], hint_growth: ["A broader business solution", "Zgjidhje më e gjerë për biznesin"], hint_advanced: ["A more involved custom build", "Zgjidhje e personalizuar më komplekse"], hint_factors: ["Scope factors", "Faktorët e shtrirjes"], hint_features: ["Your selections help us understand the pages, languages, features and delivery speed involved.", "Zgjedhjet e tua na ndihmojnë të kuptojmë faqet, gjuhët, funksionalitetet dhe afatin e realizimit."],
    m_name: ["Name", "Emri"], m_email: ["Email", "Email"], m_phone: ["Phone", "Telefon"], m_biz: ["Business", "Biznesi"], m_service: ["Interested in", "I interesuar për"], m_msg: ["Message", "Mesazhi"], m_range: ["Indicative range", "Intervali orientues"], m_sel: ["Services", "Shërbimet"], m_enq: ["enquiry", "kërkesë"], m_quote: ["Project estimate request", "Kërkesë për vlerësim projekti"], m_plan: ["Selected plan", "Paketa e zgjedhur"], m_book: ["Free consultation request", "Kërkesë për konsultë falas"], m_date: ["Preferred day", "Dita e preferuar"], m_time: ["Time", "Ora"], m_notes: ["Notes", "Shënime"], m_none: ["Not provided", "Nuk është dhënë"],
    t_open: ["Opening your email app…", "Po hapet aplikacioni i email-it…"], t_sent: ["Thank you — your message was sent.", "Faleminderit — mesazhi u dërgua."], t_pick: ["Please pick a day and a time first.", "Zgjidh fillimisht një ditë dhe një orar."], t_fill: ["Please fill in the required fields.", "Plotëso fushat e detyrueshme."],
    fd_k: ["Not sure where to start?", "Nuk e di nga të nisësh?"], fd_h: ["Find the right package in 30 seconds.", "Gjej paketën e duhur për 30 sekonda."], fd_p: ["Answer four quick questions and we'll recommend a starting point.", "Përgjigju katër pyetjeve të shpejta dhe do të të rekomandojmë një pikënisje."], pc_quiz: ["Not sure which one? Take the quick quiz →", "Nuk je i sigurt cilën të zgjedhësh? Bëj kuizin e shpejtë →"],
    fd_q: ["Question", "Pyetja"], fd_of: ["of", "nga"], fd_rec: ["We recommend", "Të rekomandojmë"], fd_based: ["Based on your answers", "Bazuar në përgjigjet e tua"], fd_talk: ["Talk to us about it", "Flasim për këtë"], fd_redo: ["Retake the quiz", "Përsërit kuizin"],
    wa_chat: ["Chat on WhatsApp", "Bisedo në WhatsApp"], wa_pop_t: ["MAREVA Digital Studio", "MAREVA Studio Dixhitale"], wa_pop: ["Hi 👋 Not sure what you need? Ask us anything on WhatsApp.", "Përshëndetje 👋 Nuk e di çfarë të duhet? Na pyet çdo gjë në WhatsApp."], wa_msg: ["Hi MAREVA! I'd like to talk about a project.", "Përshëndetje MAREVA! Do të doja të flisja për një projekt."],
    rot: [["smarter.", "faster.", "simpler.", "online."], ["më zgjuar.", "më shpejt.", "më thjeshtë.", "online."]]
  };
  const tx = k => { const v = T[k]; return v ? v[lang === 'sq' ? 1 : 0] : k };

  /* ============ content data ============ */
  const SVC = [
    { id: 'web', q: 'web', ic: '↗', t: ["Website development", "Zhvillim faqesh web"], d: ["Modern, responsive websites and online stores that make a strong first impression and turn visits into enquiries.", "Faqe moderne dhe responsive dhe dyqane online që lënë përshtypje të fortë dhe i kthejnë vizitat në kërkesa."], f: [["Custom responsive design", "Admin panel to update content yourself", "Albanian / English versions", "Speed, SEO and security basics", "Contact forms and analytics"], ["Dizajn responsive sipas masës", "Panel administrimi për të përditësuar vetë përmbajtjen", "Versione në shqip / anglisht", "Shpejtësi, SEO dhe siguri bazë", "Formularë kontakti dhe analitikë"]] },
    { id: 'auto', q: 'auto', ic: '⌘', t: ["Business automation", "Automatizim biznesi"], d: ["Automate repetitive tasks, connect your tools and create smoother workflows that save time.", "Automatizo detyrat që përsëriten, lidh mjetet e tua dhe krijo procese më të rrjedhshme që kursejnë kohë."], f: [["Process review and mapping", "Connecting the tools you already use", "Automatic notifications and follow-ups", "Data syncing between systems", "Documentation and team handover"], ["Analizë dhe hartëzim i proceseve", "Lidhja e mjeteve që përdor tashmë", "Njoftime dhe ndjekje automatike", "Sinkronizim i të dhënave mes sistemeve", "Dokumentim dhe trajnim i ekipit"]] },
    { id: 'plat', q: 'plat', ic: '▦', t: ["Digital platforms", "Platforma dixhitale"], d: ["Purpose-built portals, booking experiences, dashboards and web applications for your operations.", "Portale, rezervime, paneli dhe aplikacione web të ndërtuara për operacionet e tua."], f: [["Customer or staff portals", "Online booking and scheduling", "Dashboards and reporting", "User roles and permissions", "Integrations with your existing tools"], ["Portale për klientë ose staf", "Rezervime dhe orare online", "Paneli dhe raportim", "Role dhe leje përdoruesish", "Integrime me mjetet ekzistuese"]] },
    { id: 'crm', q: 'crm', ic: '◎', t: ["CRM solutions", "Zgjidhje CRM"], d: ["Organise leads, customers and follow-ups with CRM setup and workflows designed for your team.", "Organizo kontaktet, klientët dhe ndjekjet me konfigurim CRM dhe procese të dizajnuara për ekipin tënd."], f: [["Lead and customer pipeline", "Follow-up reminders and tasks", "Website forms feeding the CRM", "Team views and reports", "Training for your team"], ["Rrjedha e kontakteve dhe klientëve", "Kujtesa dhe detyra për ndjekje", "Formularë nga faqja që ushqejnë CRM-në", "Pamje dhe raporte për ekipin", "Trajnim për ekipin tënd"]] },
    { id: 'brand', q: 'brand', ic: '✳', t: ["Brand & visual design", "Brand dhe dizajn vizual"], d: ["Logos, visual identity, social media assets and digital design that create a consistent brand.", "Logo, identitet vizual, materiale për rrjete sociale dhe dizajn dixhital që krijojnë një brand konsistent."], f: [["Logo and colour palette", "Typography and brand guidelines", "Social media templates", "Presentation and document styles", "Website-ready asset kit"], ["Logo dhe paleta e ngjyrave", "Tipografia dhe udhëzues brandi", "Shabllone për rrjete sociale", "Stile për prezantime dhe dokumente", "Paketë materialesh gati për web"]] },
    { id: 'support', q: null, ic: '◫', t: ["Ongoing support", "Mbështetje e vazhdueshme"], d: ["Website care, updates, improvements and practical support as your business and needs evolve.", "Kujdes për faqen, përditësime, përmirësime dhe mbështetje praktike ndërsa biznesi yt rritet."], f: [["Updates and security checks", "Backups and uptime monitoring", "Content changes on request", "Small improvements each month", "A direct contact for questions"], ["Përditësime dhe kontrolle sigurie", "Kopje rezervë dhe monitorim", "Ndryshime përmbajtjeje sipas kërkesës", "Përmirësime të vogla çdo muaj", "Një kontakt i drejtpërdrejtë për pyetje"]] }
  ];
  const SVCQ = [
    { id: 'web', ic: '↗', t: ["Business website", "Faqe web biznesi"], h: ["Company, portfolio or service site", "Faqe kompanie, portofoli ose shërbimesh"] },
    { id: 'shop', ic: '🛒', t: ["Online store", "Dyqan online"], h: ["Products, cart and payments", "Produkte, shportë dhe pagesa"] },
    { id: 'crm', ic: '◎', t: ["CRM system", "Sistem CRM"], h: ["Organise leads and customers", "Organizo kontaktet dhe klientët"] },
    { id: 'auto', ic: '⌘', t: ["Automation", "Automatizim"], h: ["Save time on repetitive work", "Kurse kohë nga puna përsëritëse"] },
    { id: 'plat', ic: '▦', t: ["Custom platform / app", "Platformë / aplikacion"], h: ["Portals, dashboards, web apps", "Portale, paneli, aplikacione web"] },
    { id: 'brand', ic: '✳', t: ["Branding & design", "Branding & dizajn"], h: ["Logo and visual identity", "Logo dhe identitet vizual"] }
  ];
  const FEATS = [['booking', ["Online booking", "Rezervime online"]], ['pay', ["Online payments", "Pagesa online"]], ['blog', ["Blog / news section", "Blog / seksion lajmesh"]], ['integ', ["Integrations with other tools", "Integrime me mjete të tjera"]]];
  const SEL = [['web', ["Website development", "Zhvillim faqesh web"]], ['shop', ["Online store", "Dyqan online"]], ['auto', ["Business automation", "Automatizim biznesi"]], ['plat', ["Digital platform / web app", "Platformë dixhitale / aplikacion web"]], ['crm', ["CRM solution", "Zgjidhje CRM"]], ['brand', ["Branding and design", "Branding dhe dizajn"]], ['support', ["Website support", "Mbështetje për faqen"]], ['unsure', ["Not sure yet", "Ende pa vendosur"]]];
  const IND = [
    { id: 'hotel', t: ["Hotels & restaurants", "Hotele & restorante"], h: ["Fill more tables and rooms.", "Mbush më shumë tavolina dhe dhoma."], d: ["A website that shows your place at its best and makes booking effortless.", "Një faqe që e shfaq vendin tënd më së miri dhe e bën rezervimin pa mundim."], f: [["Online booking and enquiry flow", "Menu and gallery management", "Multilingual for international guests", "Google Maps and reviews integration", "Automatic confirmation messages"], ["Rezervime dhe kërkesa online", "Menaxhim i menusë dhe galerisë", "Shumëgjuhësh për mysafirë ndërkombëtarë", "Integrim me Google Maps dhe vlerësime", "Mesazhe konfirmimi automatike"]] },
    { id: 'clinic', t: ["Clinics & dental", "Klinika & stomatologji"], h: ["Make booking a patient's easiest step.", "Bëje rezervimin hapin më të lehtë për pacientin."], d: ["Clear services, a trustworthy presentation and appointment scheduling that reduces phone calls.", "Shërbime të qarta, prezantim që krijon besim dhe orare që ulin telefonatat."], f: [["Online appointment requests", "Service and team pages", "Reminder messages by email", "Patient enquiry CRM", "Privacy-conscious forms"], ["Kërkesa online për takime", "Faqe për shërbimet dhe ekipin", "Mesazhe kujtese me email", "CRM për kërkesat e pacientëve", "Formularë me kujdes për privatësinë"]] },
    { id: 'estate', t: ["Real estate", "Pasuri të paluajtshme"], h: ["Turn listings into leads.", "Ktheji njoftimet në kontakte."], d: ["Searchable listings, rich property pages and a CRM that tracks every enquiry.", "Njoftime të kërkueshme, faqe të pasura pronash dhe një CRM që ndjek çdo kërkesë."], f: [["Property listings with filters", "Photo galleries and map view", "Enquiries captured straight into the CRM", "Admin panel for agents", "Multilingual listings"], ["Njoftime pronash me filtra", "Galeri fotosh dhe pamje në hartë", "Kërkesat shkojnë direkt në CRM", "Panel administrimi për agjentët", "Njoftime shumëgjuhëshe"]] },
    { id: 'car', t: ["Car rental", "Makina me qira"], h: ["Let customers book in minutes.", "Lejoji klientët të rezervojnë në pak minuta."], d: ["A fleet showcase with availability, pricing and a simple booking process.", "Një pasqyrë e flotës me disponueshmëri, çmime dhe rezervim të thjeshtë."], f: [["Fleet catalogue with filters", "Availability and price calculator", "Booking requests and confirmations", "Admin for vehicles and bookings", "WhatsApp and phone shortcuts"], ["Katalog flote me filtra", "Disponueshmëri dhe llogaritës çmimi", "Kërkesa dhe konfirmime rezervimi", "Administrim për makinat dhe rezervimet", "Shkurtore WhatsApp dhe telefoni"]] },
    { id: 'shop', t: ["Online stores", "Dyqane online"], h: ["Sell beyond your location.", "Shit përtej vendndodhjes sate."], d: ["A store that is easy to shop and easy to run, with the payment and delivery options your customers expect.", "Një dyqan i lehtë për t'u blerë dhe për t'u menaxhuar, me opsionet e pagesës dhe dërgesës që presin klientët."], f: [["Product catalogue and search", "Secure checkout and payments", "Delivery and stock management", "Order notification automation", "Analytics and reporting"], ["Katalog produktesh dhe kërkim", "Pagesa dhe checkout i sigurt", "Menaxhim dërgesash dhe stoku", "Automatizim njoftimesh për porositë", "Analitikë dhe raportim"]] },
    { id: 'pro', t: ["Professional services", "Shërbime profesionale"], h: ["Look as reliable as you are.", "Dukju po aq i besueshëm sa je."], d: ["Law, accounting, consulting and agencies: a credible site and a system to manage clients.", "Juridik, kontabilitet, konsulencë dhe agjenci: një faqe me besueshmëri dhe një sistem për menaxhimin e klientëve."], f: [["Clear service and team pages", "Case studies and testimonials", "Consultation booking", "Client portal or document sharing", "CRM for leads and follow-ups"], ["Faqe të qarta shërbimesh dhe ekipi", "Raste studimore dhe rekomandime", "Rezervim konsultimi", "Portal klientësh ose ndarje dokumentesh", "CRM për kontakte dhe ndjekje"]] }
  ];
  const PROJ = [
    { cat: 'website', t: ["Hospitality website", "Faqe për hospitalitet"], s: ["Website · Booking-focused experience", "Faqe web · Përvojë e fokusuar te rezervimet"], tag: ["Website", "Faqe web"], m: ["Stay somewhere special.", "Qëndro diku të veçantë."], d: ["A concept for a hotel or guesthouse: immersive imagery, clear room options and a booking enquiry that takes seconds.", "Koncept për hotel ose bujtinë: imazhe tërheqëse, opsione të qarta dhomash dhe kërkesë rezervimi që zgjat sekonda."], f: [["Room and rate showcase", "Availability enquiry form", "Gallery and location map"], ["Prezantim dhomash dhe tarifash", "Formular kërkese disponueshmërie", "Galeri dhe hartë vendndodhjeje"]] },
    { cat: 'platform', image: 'https://cdn.dribbble.com/users/13221470/screenshots/20421414/media/362dcfd97030a1c8a305dc0795a3e9da.png', t: ["Appointment platform", "Platformë takimesh"], s: ["Digital platform · Scheduling concept", "Platformë dixhitale · Koncept orari"], tag: ["Platform", "Platformë"], m: ["Your day, organised.", "Dita jote, e organizuar."], d: ["A scheduling concept for clinics, salons and consultants: clients pick a slot, the team sees a clear daily view.", "Koncept orari për klinika, salone dhe konsulentë: klienti zgjedh orarin, ekipi shikon një pamje të qartë ditore."], f: [["Slot selection for clients", "Daily agenda for staff", "Automatic reminders"], ["Zgjedhje orari për klientët", "Axhendë ditore për stafin", "Kujtesa automatike"]] },
    { cat: 'website', image: 'https://www.creativefabrica.com/wp-content/uploads/2022/04/12/Design-Development-Company-Header-Graphics-28853457-1.jpg', t: ["Restaurant website", "Faqe për restorant"], s: ["Website · Menu and enquiries", "Faqe web · Menu dhe kërkesa"], tag: ["Website", "Faqe web"], m: ["Good things, made fresh.", "Gjëra të mira, të gatuara fresk."], d: ["A warm, appetising concept with an easy-to-update menu, table enquiries and event requests.", "Koncept i ngrohtë dhe i shijshëm me menu të lehtë për t'u përditësuar, kërkesa për tavolina dhe evente."], f: [["Editable digital menu", "Table and event enquiries", "Social media integration"], ["Menu dixhitale e editueshme", "Kërkesa për tavolina dhe evente", "Integrim me rrjetet sociale"]] },
    { cat: 'brand', t: ["Brand identity system", "Sistem identiteti brandi"], s: ["Visual identity · Digital design", "Identitet vizual · Dizajn dixhital"], tag: ["Brand", "Brand"], m: ["A clear brand direction.", "Një drejtim i qartë brandi."], d: ["A cohesive identity concept: logo, colours, typography and ready-to-use digital assets.", "Koncept identiteti i unifikuar: logo, ngjyra, tipografi dhe materiale dixhitale gati për përdorim."], f: [["Logo and palette", "Typography and guidelines", "Social and web assets"], ["Logo dhe paleta", "Tipografia dhe udhëzuesit", "Materiale për rrjete sociale dhe web"]] }
  ];
  // For real portfolio items, add image: 'assets/project.jpg' and url: 'https://...' to the object in PROJ.
  PROJ.forEach(project => { project.image = project.image || ''; project.url = project.url || ''; });

  const STEPS = [
    { t: ["Discover", "Zbulojmë"], d: ["We learn about your business, customers, current tools and what you want to improve.", "Mësojmë për biznesin tënd, klientët, mjetet aktuale dhe çfarë dëshiron të përmirësosh."], g: ["You get: a short brief and clear priorities", "Merr: një përmbledhje të shkurtër dhe prioritete të qarta"] },
    { t: ["Plan", "Planifikojmë"], d: ["We define the right scope, features, priorities and timeline before development begins.", "Përcaktojmë shtrirjen e duhur, funksionalitetet, prioritetet dhe afatet para se të nisë zhvillimi."], g: ["You get: scope, timeline and a clear quote", "Merr: shtrirjen, afatet dhe një ofertë të qartë"] },
    { t: ["Design & build", "Dizajnojmë & ndërtojmë"], d: ["We shape the experience, build the solution and keep you involved along the way.", "Formësojmë përvojën, ndërtojmë zgjidhjen dhe të mbajmë të përfshirë gjatë gjithë rrugës."], g: ["You get: previews to review and feedback rounds", "Merr: parapamje për t'i shqyrtuar dhe raunde komentesh"] },
    { t: ["Launch & improve", "Lançojmë & përmirësojmë"], d: ["We test, launch and help you maintain and improve your digital tools over time.", "Testojmë, lançojmë dhe të ndihmojmë të mirëmbash dhe të përmirësosh mjetet dixhitale me kohën."], g: ["You get: a live product, training and support options", "Merr: produkt të gatshëm, trajnim dhe opsione mbështetjeje"] }
  ];
  const PKG = [
    { id: 'Launch', l: ["A strong starting point", "Një nisje e fortë"], d: ["For businesses ready for a polished and professional online presence.", "Për biznese që janë gati për një prani online të kujdesshme dhe profesionale."], f: [["Responsive business website", "Core pages and contact form", "Essential on-page setup", "Launch support"], ["Faqe web responsive për biznesin", "Faqet kryesore dhe formular kontakti", "Konfigurim bazë për SEO", "Mbështetje gjatë lançimit"]], p: ['web'] },
    { id: 'Connect', feat: 1, l: ["Most flexible", "Më fleksibli"], d: ["For teams that want to connect customers, data and everyday workflows.", "Për ekipe që duan të lidhin klientët, të dhënat dhe punën e përditshme."], f: [["Everything in Launch, as needed", "CRM setup and configuration", "Workflow automation", "Forms, integrations or dashboards"], ["Gjithçka nga Launch, sipas nevojës", "Instalim dhe konfigurim CRM", "Automatizim i proceseve", "Formularë, integrime ose paneli"]], p: ['web', 'crm', 'auto'] },
    { id: 'Platform', l: ["Built around your idea", "Ndërtuar rreth idesë tënde"], d: ["For more tailored digital products and business platforms.", "Për produkte dixhitale dhe platforma biznesi më të personalizuara."], f: [["Custom web application", "User roles and workflows", "Data and system integrations", "Ongoing improvement options"], ["Aplikacion web i personalizuar", "Role përdoruesish dhe procese", "Integrime të dhënash dhe sistemesh", "Opsione për përmirësim të vazhdueshëm"]], p: ['plat'] }
  ];
  const FAQ = [
    { q: ["Can you build a website for a small business?", "A mund të ndërtoni një faqe web për një biznes të vogël?"], a: ["Yes. We work with small businesses across different industries and shape the website around your services, customers and goals.", "Po. Punojmë me biznese të vogla në industri të ndryshme dhe e formësojmë faqen rreth shërbimeve, klientëve dhe qëllimeve tuaja."] },
    { q: ["Can you automate tasks we already do manually?", "A mund të automatizoni detyra që i bëjmë ende me dorë?"], a: ["Often, yes. We can review the process, identify repetitive steps and propose a suitable workflow or integration. The right approach depends on the tools you currently use.", "Shpesh po. Mund të shqyrtojmë procesin, të identifikojmë hapat që përsëriten dhe të propozojmë një rrjedhë pune ose integrim të përshtatshëm. Qasja varet nga mjetet që përdorni aktualisht."] },
    { q: ["Do you work on existing websites and systems?", "A punoni mbi faqe dhe sisteme ekzistuese?"], a: ["Yes. We can help improve, maintain or extend an existing website, CRM or digital workflow where the platform allows it.", "Po. Mund të ndihmojmë në përmirësimin, mirëmbajtjen ose zgjerimin e një faqeje, CRM-je ose procesi dixhital ekzistues, aty ku platforma e lejon."] },
    { q: ["How long does a project take?", "Sa zgjat një projekt?"], a: ["It depends on the scope, content and integrations. After an initial conversation, we'll outline a realistic timeline before work starts.", "Varet nga shtrirja, përmbajtja dhe integrimet. Pas një bisede fillestare, do të përcaktojmë një afat realist para se të nisë puna."] },
    { q: ["Will my website show up on Google?", "A do të shfaqet faqja ime në Google?"], a: ["We build every site with solid SEO foundations: fast pages, mobile-friendly layouts, clean structure and proper titles and descriptions. Ranking for competitive searches takes time and ongoing work, and no one can honestly guarantee a first-place position.", "Çdo faqe e ndërtojmë me themele të forta SEO: faqe të shpejta, dizajn për celular, strukturë të pastër dhe tituj e përshkrime të duhura. Renditja për kërkime konkurruese kërkon kohë dhe punë të vazhdueshme, dhe askush nuk mund të garantojë ndershmërisht vendin e parë."] },
    { q: ["Can I update the website myself?", "A mund ta përditësoj vetë faqen?"], a: ["Yes, where it makes sense. We can include an easy admin panel so you can edit texts, images or products, and show you how to use it. Or we can handle the updates for you.", "Po, aty ku ka kuptim. Mund të përfshijmë një panel të thjeshtë administrimi për të ndryshuar tekste, imazhe ose produkte, dhe të të tregojmë si ta përdorësh. Ose mund t'i bëjmë ne përditësimet."] },
    { q: ["Can I request a custom solution?", "A mund të kërkoj një zgjidhje të personalizuar?"], a: ["Absolutely. Tell us what you want to achieve, even if you are not sure what technology you need. We'll help define a practical starting point.", "Absolutisht. Na trego çfarë dëshiron të arrish, edhe nëse nuk je i sigurt çfarë teknologjie të duhet. Do të të ndihmojmë të përcaktosh një pikënisje praktike."] }
  ];

  /* ============ static text ============ */
  function applyStatic() {
    $$('[data-i18n]').forEach(e => { e.textContent = tx(e.dataset.i18n) });
    $$('[data-i18n-html]').forEach(e => { e.innerHTML = tx(e.dataset.i18nHtml) });
    $$('[data-i18n-ph]').forEach(e => { e.placeholder = tx(e.dataset.i18nPh) });
    document.title = tx('title'); document.documentElement.lang = lang;
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    $('#formNote').textContent = CONFIG.formEndpoint ? tx('note_api') : tx('note_mail');
  }

  function renderMarquee() { const g = ['tr1', 'tr2', 'tr3', 'tr4', 'tr5', 'ft_tag'].map(k => `<span>${tx(k).toUpperCase()}</span>`).join(''); $('#marquee').innerHTML = g + g + g + g }

  /* ============ rotating hero word ============ */
  let rotTimer, rotI = 0;
  function startRot() {
    clearInterval(rotTimer); const el = $('#rot'), words = L(T.rot); rotI = 0; el.textContent = words[0];
    rotTimer = setInterval(() => {
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
        rotI = (rotI + 1) % words.length; el.textContent = words[rotI];
        return;
      }
      el.classList.add('out'); setTimeout(() => { rotI = (rotI + 1) % words.length; el.textContent = words[rotI]; el.classList.remove('out') }, 300);
    }, 2600);
  }

  /* ============ modal / toast ============ */
  let lastFocus = null;
  function openModal(html) { lastFocus = document.activeElement; $('#modalBody').innerHTML = html; $('#modal').classList.add('open'); document.body.style.overflow = 'hidden'; $('#modalX').focus() }
  function closeModal() { $('#modal').classList.remove('open'); document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus() }
  let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3800) }
  $('#modalX').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal() });
  document.addEventListener('keydown', e => {
    if (!$('#modal').classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') { const f = $$('button,a[href],input,select,textarea', $('#modal')).filter(x => !x.disabled); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() } }
  });

  /* ============ services ============ */
  function renderServices() {
    $('#serviceGrid').innerHTML = SVC.map((s, i) => `<article class="service ${rv()}" tabindex="0" role="button" data-svc="${s.id}"><span class="service-no">0${i + 1}</span><div class="service-icon">${s.ic}</div><h3>${L(s.t)}</h3><p>${L(s.d)}</p><span class="more">${tx('more')} +</span></article>`).join('');
    observe($('#serviceGrid'));
  }
  function openService(id) {
    const s = SVC.find(x => x.id === id); if (!s) return;
    openModal(`<div class="kicker">${tx('svc_k')}</div><h3>${L(s.t)}</h3><p>${L(s.d)}</p><h4>${tx('incl')}</h4><ul class="ind-list">${L(s.f).map(x => `<li>${x}</li>`).join('')}</ul><div class="actions"><a class="btn btn-ghost" href="service.html?service=${encodeURIComponent(s.id)}">${tx('svc_info')}</a></div>`);
  }
  $('#serviceGrid').addEventListener('click', e => { const c = e.target.closest('[data-svc]'); if (c) openService(c.dataset.svc) });
  $('#serviceGrid').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const c = e.target.closest('[data-svc]'); if (c) { e.preventDefault(); openService(c.dataset.svc) } } });

  /* ============ industries ============ */
  let indActive = 'hotel';
  function renderInd() {
    $('#indTabs').innerHTML = IND.map(i => `<button type="button" role="tab" aria-selected="${i.id === indActive}" class="filter ${i.id === indActive ? 'active' : ''}" data-ind="${i.id}">${L(i.t)}</button>`).join('');
    const i = IND.find(x => x.id === indActive);
    $('#indPanel').innerHTML = `<div class="ind-panel" role="tabpanel"><div><div class="kicker">${L(i.t)}</div><h3 style="margin-top:14px">${L(i.h)}</h3><p>${L(i.d)}</p><button class="btn btn-gold" type="button" data-indcta="${i.id}">${tx('ind_cta')}</button></div><ul class="ind-list">${L(i.f).map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  }
  $('#indTabs').addEventListener('click', e => { const b = e.target.closest('[data-ind]'); if (b) { indActive = b.dataset.ind; renderInd() } });
  $('#indPanel').addEventListener('click', e => {
    const b = e.target.closest('[data-indcta]'); if (!b) return; const i = IND.find(x => x.id === b.dataset.indcta);
    const map = { hotel: 'web', clinic: 'plat', estate: 'crm', car: 'plat', shop: 'shop', pro: 'web' };
    prefill(map[i.id], lang === 'sq' ? `Jam i interesuar për një zgjidhje për: ${L(i.t)}.` : `I'm interested in a solution for: ${L(i.t)}.`)
  });

  /* ============ work / concepts ============ */
  let workF = 'all';
  function renderProjects() {
    const fs = [['all', 'f_all'], ['website', 'f_web'], ['platform', 'f_plat'], ['brand', 'f_brand']];
    $('#workFilters').innerHTML = fs.map(([k, t]) => `<button class="filter ${k === workF ? 'active' : ''}" data-filter="${k}">${tx(t)}</button>`).join('');
    $('#workGrid').innerHTML = PROJ.map((p, i) => `<article class="project ${rv()} ${workF !== 'all' && p.cat !== workF ? 'hidden' : ''}" data-proj="${i}" tabindex="0" role="button" aria-label="${L(p.t)}">
          <div class="project-art ${p.image ? 'has-project-image' : ''}">
            ${p.image ? `<img class="project-image" src="${p.image}" alt="${L(p.t)}" loading="lazy">` : `<div class="browser"><div class="browser-bar"><i></i><i></i><i></i></div><div class="site-mock"><div class="mock-copy"><b>${L(p.m)}</b><span></span><span></span><em></em></div><div class="mock-photo"></div></div></div>`}
          </div>
          <div class="project-info"><div><h3>${L(p.t)}</h3><p>${L(p.s)}</p></div><span class="project-tag">${L(p.tag)}</span></div></article>`).join('');
    observe($('#workGrid'));
  }
  $('#workFilters').addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (b) { workF = b.dataset.filter; renderProjects() } });
  function openProject(i) {
    const p = PROJ[i];
    openModal(`${p.image ? `<img class="project-modal-image" src="${p.image}" alt="${L(p.t)}">` : ''}<div class="kicker">${tx('proj_k')}</div><h3>${L(p.t)}</h3><p>${L(p.d)}</p><h4>${tx('feat')}</h4><ul class="ind-list">${L(p.f).map(x => `<li>${x}</li>`).join('')}</ul><div class="actions"><button class="btn btn-gold" data-cta="proj:${i}">${tx('proj_cta')}</button><a class="btn btn-visit" href="https://web.facebook.com/?_rdc=1&amp;_rdr#" target="_blank" rel="noopener noreferrer">${tx('visit_page')} ↗</a></div>`);
  }
  $('#workGrid').addEventListener('click', e => { const c = e.target.closest('[data-proj]'); if (c) openProject(+c.dataset.proj) });
  $('#workGrid').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const c = e.target.closest('[data-proj]'); if (c) { e.preventDefault(); openProject(+c.dataset.proj) } } });

  /* modal call-to-actions */
  $('#modalBody').addEventListener('click', e => {
    const c = e.target.closest('[data-cta]'); if (!c) return; const [kind, v] = c.dataset.cta.split(':'); closeModal();
    if (kind === 'svc') { const s = SVC.find(x => x.id === v); if (s.q) presetQuote([s.q]); else prefill('support', '') }
    if (kind === 'proj') { const p = PROJ[+v]; prefill(p.cat === 'brand' ? 'brand' : p.cat === 'platform' ? 'plat' : 'web', lang === 'sq' ? `Do të doja një koncept të ngjashëm me: ${L(p.t)}.` : `I'd like a concept similar to: ${L(p.t)}.`) }
  });

  /* ============ process steps ============ */
  let stepOpen = 0;
  function renderSteps() {
    $('#steps').innerHTML = STEPS.map((s, i) => `<button type="button" class="step ${i === stepOpen ? 'open' : ''}" data-step="${i}" aria-expanded="${i === stepOpen}"><div class="step-no">0${i + 1}</div><div><h3>${L(s.t)}</h3><p>${L(s.d)}</p><div class="get">${L(s.g)}</div></div></button>`).join('');
  }
  $('#steps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) { stepOpen = +b.dataset.step; renderSteps() } });

  /* ============ pricing packages ============ */
  function renderPricing() {
    $('#priceGrid').innerHTML = PKG.map(p => `<article class="price-card ${p.feat ? 'featured' : ''}"><div class="price-label">${L(p.l)}</div><h3>${p.id}</h3><p>${L(p.d)}</p><ul>${L(p.f).map(x => `<li>${x}</li>`).join('')}</ul><a class="btn ${p.feat ? 'btn-gold' : ''}" href="#quote" data-plan="${p.id}">${tx('pc_btn')} ${p.id} ↗</a></article>`).join('');
  }
  $('#priceGrid').addEventListener('click', e => { const a = e.target.closest('[data-plan]'); if (!a) return; e.preventDefault(); const p = PKG.find(p => p.id === a.dataset.plan); presetQuote(p.p, p.id) });

  /* ============ FAQ with search ============ */
  let faqOpen = -1;
  function renderFaq() {
    const q = ($('#faqSearch').value || '').trim().toLowerCase();
    const items = FAQ.map((f, i) => ({ f, i })).filter(({ f }) => !q || (L(f.q) + ' ' + L(f.a)).toLowerCase().includes(q));
    $('#faqList').innerHTML = items.length ? items.map(({ f, i }) => `<div class="faq-item ${i === faqOpen ? 'open' : ''}"><button class="faq-q" data-faq="${i}" aria-expanded="${i === faqOpen}"><span>${L(f.q)}</span><span>＋</span></button><div class="faq-a"><div><p>${L(f.a)}</p></div></div></div>`).join('') : `<div class="faq-none">${tx('fq_none')} <a href="#contact">${tx('fq_ask')}</a></div>`;
  }
  $('#faqList').addEventListener('click', e => { const b = e.target.closest('[data-faq]'); if (!b) return; const i = +b.dataset.faq; faqOpen = faqOpen === i ? -1 : i; renderFaq() });
  $('#faqSearch').addEventListener('input', renderFaq);

  /* ============ package finder quiz ============ */
  const QZ = [
    {
      t: ["What is your main goal right now?", "Cili është qëllimi yt kryesor tani?"], o: [
        { l: ["Get a professional website", "Të kem një faqe web profesionale"], s: { Launch: 2 } },
        { l: ["Sell products online", "Të shes produkte online"], s: { Launch: 1, Connect: 1 }, sv: 'shop' },
        { l: ["Organise customers and leads", "Të organizoj klientët dhe kontaktet"], s: { Connect: 2 } },
        { l: ["Save time on repetitive work", "Të kursej kohë nga puna përsëritëse"], s: { Connect: 2 } },
        { l: ["Build a custom tool or platform", "Të ndërtoj një mjet ose platformë të personalizuar"], s: { Platform: 3 } },
        { l: ["Refresh my brand and design", "Të rifreskoj brandin dhe dizajnin"], s: { Launch: 1 }, sv: 'brand' }]
    },
    {
      t: ["Where are you starting from?", "Nga ku po nisni?"], o: [
        { l: ["From scratch", "Nga zero"], s: { Launch: 1 } },
        { l: ["I have a website that needs improving", "Kam një faqe që duhet përmirësuar"], s: { Launch: 1, Connect: 1 } },
        { l: ["I use several disconnected tools", "Përdor disa mjete të palidhura"], s: { Connect: 2 } }]
    },
    {
      t: ["How big is your team?", "Sa i madh është ekipi yt?"], o: [
        { l: ["Just me", "Vetëm unë"], s: { Launch: 1 } },
        { l: ["2–10 people", "2–10 persona"], s: { Connect: 1 } },
        { l: ["More than 10", "Mbi 10 persona"], s: { Connect: 1, Platform: 1 } }]
    },
    {
      t: ["How tailored should it be?", "Sa e personalizuar duhet të jetë?"], o: [
        { l: ["A ready-made structure is fine", "Një strukturë e gatshme më mjafton"], s: { Launch: 1 } },
        { l: ["Some customisation", "Pak personalizim"], s: { Connect: 1 } },
        { l: ["Fully custom, built around us", "Plotësisht e personalizuar, rreth nesh"], s: { Platform: 2 } }]
    }
  ];
  const PKGWHY = {
    Launch: ["A polished, professional website is the right first step: clear, fast and ready to bring in enquiries.", "Një faqe web profesionale dhe e kujdesshme është hapi i duhur i parë: e qartë, e shpejtë dhe gati të sjellë kërkesa."],
    Connect: ["You would benefit most from connecting your website, customers and daily workflows, so less work is done by hand.", "Do të përfitosh më shumë duke lidhur faqen, klientët dhe punën e përditshme, që më pak punë të bëhet me dorë."],
    Platform: ["Your needs point to a tailored product: a custom platform built around your processes and users.", "Nevojat e tua tregojnë për një produkt të personalizuar: një platformë e ndërtuar rreth proceseve dhe përdoruesve të tu."]
  };
  const F = { a: [] };
  function scoreFinder() { const s = { Launch: 0, Connect: 0, Platform: 0 }; F.a.forEach((ai, qi) => { const sc = QZ[qi].o[ai].s; for (const k in sc) s[k] += sc[k] }); return ['Launch', 'Platform'].reduce((b, k) => s[k] > s[b] ? k : b, 'Connect') }
  function finderMsg(pk) { const ans = F.a.map((ai, qi) => L(QZ[qi].o[ai].l)).join('; '); return lang === 'sq' ? `Përshëndetje MAREVA! Kuizi i paketave më rekomandoi: ${pk}. Përgjigjet e mia: ${ans}.` : `Hi MAREVA! The package quiz recommended: ${pk}. My answers: ${ans}.` }
  function renderFinder() {
    const box = $('#finderBox'), n = QZ.length, k = F.a.length;
    const bars = `<div class="wiz-steps">${QZ.map((_, i) => `<span class="wiz-step ${i <= k ? 'done' : ''}"></span>`).join('')}</div>`;
    if (k < n) {
      const q = QZ[k];
      box.innerHTML = bars + `<div class="fd-count">${tx('fd_q')} ${k + 1} ${tx('fd_of')} ${n}</div><h3 class="wiz-title">${L(q.t)}</h3><div class="choice-grid" style="margin-top:18px">${q.o.map((o, i) => `<button type="button" class="choice" data-f="${i}"><b>${L(o.l)}</b></button>`).join('')}</div>${k ? `<div class="wiz-nav"><button type="button" class="btn btn-ghost" data-fd="back">← ${tx('back')}</button><span></span></div>` : ''}`;
      return;
    }
    const pk = scoreFinder(), p = PKG.find(x => x.id === pk);
    box.innerHTML = bars + `<div class="fd-result"><div class="kicker">${tx('fd_rec')}</div><h3>${pk}</h3><p class="fd-why">${L(PKGWHY[pk])}</p><ul class="ind-list">${L(p.f).map(x => `<li>${x}</li>`).join('')}</ul><div class="fd-based"><small>${tx('fd_based')}</small><div class="fd-chips">${F.a.map((ai, qi) => `<span>${L(QZ[qi].o[ai].l)}</span>`).join('')}</div></div><div class="actions"><button type="button" class="btn btn-navy" data-fd="talk">${tx('fd_talk')}</button>${CONFIG.whatsapp ? `<button type="button" class="btn btn-ghost" data-fd="wa"><svg class="wa-i"><use href="#waI"/></svg>${tx('wa_chat')}</button>` : ''}<button type="button" class="btn btn-ghost" data-fd="redo">↺ ${tx('fd_redo')}</button></div></div>`;
  }
  $('#finderBox').addEventListener('click', e => {
    const c = e.target.closest('[data-f]'); if (c) { F.a.push(+c.dataset.f); renderFinder(); return }
    const b = e.target.closest('[data-fd]'); if (!b) return; const k = b.dataset.fd;
    if (k === 'back') { F.a.pop(); renderFinder() }
    else if (k === 'redo') { F.a = []; renderFinder() }
    else if (k === 'talk') prefill('unsure', finderMsg(scoreFinder()));
    else if (k === 'wa') waOpen(finderMsg(scoreFinder()));
  });

  /* ============ quote calculator ============ */
  const Q = { step: 0, svc: new Set(), plan: '', pages: 5, langs: 1, feat: new Set(), rush: false, care: false, c: { name: '', email: '', phone: '', business: '', notes: '' } };
  const hasSite = () => Q.svc.has('web') || Q.svc.has('shop');
  function calc() {
    let lo = 0, hi = 0; Q.svc.forEach(s => { lo += PRICE[s][0]; hi += PRICE[s][1] });
    if (hasSite() && Q.pages > 5) { lo += (Q.pages - 5) * EXTRA_PAGE[0]; hi += (Q.pages - 5) * EXTRA_PAGE[1] }
    Q.feat.forEach(f => { lo += ADD[f][0]; hi += ADD[f][1] });
    if (hasSite() || Q.svc.has('plat')) { const m = 1 + EXTRA_LANG * (Q.langs - 1); lo *= m; hi *= m }
    if (Q.rush) { lo *= 1 + RUSH; hi *= 1 + RUSH }
    const r = n => Math.round(n / 50) * 50; return { lo: r(lo), hi: r(hi) };
  }
  const svcName = id => L(SVCQ.find(s => s.id === id).t);
  function summaryLines() {
    const out = []; if (Q.svc.size) out.push([...Q.svc].map(svcName).join(', '));
    if (hasSite()) out.push(`${Q.pages} ${tx('pages_u')}`);
    if ((hasSite() || Q.svc.has('plat')) && Q.langs > 1) out.push(`${Q.langs} ${tx('q_langs').toLowerCase()}`);
    FEATS.filter(([k]) => Q.feat.has(k)).forEach(([, t]) => out.push(L(t)));
    if (Q.rush) out.push(tx('q_rush')); if (Q.care) out.push(tx('q_care')); return out;
  }
  let estPrev = { lo: 0, hi: 0 }, tweenId = 0;
  function tweenEstimate(lo, hi, has) {
    const id = ++tweenId, a = estPrev; estPrev = has ? { lo, hi } : { lo: 0, hi: 0 };
    if (!has || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const t0 = performance.now(), D = 450;
    (function f(t) {
      if (id !== tweenId) return; const el = $('.est-amt'); if (!el) return; const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3);
      el.textContent = `${money(Math.round((a.lo + (lo - a.lo) * e) / 10) * 10)} – ${money(Math.round((a.hi + (hi - a.hi) * e) / 10) * 10)}`;
      if (p < 1) requestAnimationFrame(f); else el.textContent = `${money(lo)} – ${money(hi)}`
    })(t0);
  }
  function updateEstimate() {
    const has = Q.svc.size > 0, { lo, hi } = calc();
    const level = !has ? 'none' : hi < 2200 ? 'starter' : hi < 6000 ? 'growth' : 'advanced';
    const hint = level === 'starter' ? tx('hint_starter') : level === 'growth' ? tx('hint_growth') : level === 'advanced' ? tx('hint_advanced') : tx('est_none');
    $('#estimate').innerHTML = `<small>${tx('est_t')}</small><div class="est-amt ${has ? '' : 'empty'}">${hint}</div><div class="est-sub">${has && Q.care ? tx('est_month') : ''}</div><h4 class="est-list-heading">${tx('hint_factors')}</h4><ul class="est-list">${summaryLines().map(l => `<li>${l}</li>`).join('')}</ul><p class="est-note">${has ? tx('hint_features') + ' ' : ''}${tx('est_note')}</p>${has ? `<button type="button" class="est-reset" id="estReset">↺ ${tx('est_reset')}</button>` : ''}`;
    tweenId++;
  }
  function resetQ() { Q.step = 0; Q.svc = new Set(); Q.plan = ''; Q.pages = 5; Q.langs = 1; Q.feat = new Set(); Q.rush = false; Q.care = false; renderQuote() }
  function presetQuote(list, planName = '') { resetQ(); Q.plan = planName; list.forEach(s => Q.svc.add(s)); Q.step = 1; renderQuote(); $('#quote').scrollIntoView({ behavior: 'smooth' }) }
  function renderQuote() {
    const m = $('#wizMain');
    let h = `<div class="wiz-steps">${[0, 1, 2].map(i => `<span class="wiz-step ${i <= Q.step ? 'done' : ''}"></span>`).join('')}</div>`;
    if (Q.plan) h += `<div class="selected-plan-note"><div><span>${tx('plan_selected')}</span><strong>${Q.plan}</strong></div><p>${tx('plan_adjust')}</p></div>`;
    if (Q.step === 0) {
      h += `<h3 class="wiz-title">${tx('q1t')}</h3><p class="wiz-sub">${tx('q1s')}</p><div class="choice-grid">${SVCQ.map(s => `<button type="button" class="choice ${Q.svc.has(s.id) ? 'sel' : ''}" data-q="svc" data-v="${s.id}" aria-pressed="${Q.svc.has(s.id)}"><b>${s.ic} ${L(s.t)}</b><span>${L(s.h)}</span></button>`).join('')}</div><div class="wiz-nav"><span></span><button type="button" class="btn btn-gold" data-q="next" ${Q.svc.size ? '' : 'disabled'}>${tx('next')} →</button></div>`;
    } else if (Q.step === 1) {
      h += `<h3 class="wiz-title">${tx('q2t')}</h3><p class="wiz-sub">${tx('q2s')}</p>`;
      if (hasSite()) h += `<div class="opt-label"><span>${tx('q_pages')}</span><output id="pagesOut">${Q.pages} ${tx('pages_u')}</output></div><input type="range" id="pagesRange" min="3" max="20" value="${Q.pages}" aria-label="${tx('q_pages')}">`;
      if (hasSite() || Q.svc.has('plat')) h += `<div class="opt-label"><span>${tx('q_langs')}</span></div><div class="seg">${[1, 2, 3].map(n => `<button type="button" class="choice ${Q.langs === n ? 'sel' : ''}" data-q="langs" data-v="${n}" aria-pressed="${Q.langs === n}"><b>${n}</b></button>`).join('')}</div>`;
      h += `<div class="opt-label"><span>${tx('q_feat')}</span></div><div class="choice-grid">${FEATS.map(([k, t]) => `<button type="button" class="choice ${Q.feat.has(k) ? 'sel' : ''}" data-q="feat" data-v="${k}" aria-pressed="${Q.feat.has(k)}"><b>${L(t)}</b></button>`).join('')}</div>`;
      h += `<div class="opt-label"><span>${tx('q_time')}</span></div><div class="seg"><button type="button" class="choice ${!Q.rush ? 'sel' : ''}" data-q="rush" data-v="0"><b>${tx('q_std')}</b></button><button type="button" class="choice ${Q.rush ? 'sel' : ''}" data-q="rush" data-v="1"><b>${tx('q_rush')}</b></button></div>`;
      h += `<div class="opt-label"><span>${tx('q_care')}</span></div><button type="button" class="choice ${Q.care ? 'sel' : ''}" data-q="care" aria-pressed="${Q.care}" style="width:100%"><b>${tx('q_care')}</b><span>${tx('q_care_h')}</span></button>`;
      h += `<div class="wiz-nav"><button type="button" class="btn btn-ghost" data-q="back">← ${tx('back')}</button><button type="button" class="btn btn-gold" data-q="next">${tx('next')} →</button></div>`;
    } else {
      const c = Q.c;
      h += `<h3 class="wiz-title">${tx('q3t')}</h3><p class="wiz-sub">${tx('q3s')}</p><form id="quoteForm" class="contact-form" novalidate><div class="field"><label for="qn">${tx('l_name')}</label><input id="qn" name="name" value="" autocomplete="name" required></div><div class="field"><label for="qe">${tx('l_email')}</label><input id="qe" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="qp">${tx('l_phone')}</label><input id="qp" name="phone" type="tel" autocomplete="tel"></div><div class="field"><label for="qb">${tx('l_biz')}</label><input id="qb" name="business" autocomplete="organization"></div><div class="field full"><label for="qm">${tx('m_notes')}</label><textarea id="qm" name="notes" placeholder="${tx('ph_msg')}"></textarea></div><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="field full btn-row"><button type="button" class="btn btn-ghost" data-q="back">← ${tx('back')}</button><button type="submit" class="btn btn-gold">${tx('btn_email')}</button>${CONFIG.whatsapp ? `<button type="button" class="btn btn-navy" id="quoteWa">${tx('btn_wa')}</button>` : ''}</div></form>`;
    }
    m.innerHTML = h;
    if (Q.step === 2) { const f = $('#quoteForm'); const el = f.elements; el.name.value = Q.c.name; el.email.value = Q.c.email; el.phone.value = Q.c.phone; el.business.value = Q.c.business; el.notes.value = Q.c.notes }
    updateEstimate();
  }
  $('#wizMain').addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (!b) return; const k = b.dataset.q, v = b.dataset.v;
    if (k === 'svc') { Q.svc.has(v) ? Q.svc.delete(v) : Q.svc.add(v) }
    else if (k === 'langs') Q.langs = +v;
    else if (k === 'feat') { Q.feat.has(v) ? Q.feat.delete(v) : Q.feat.add(v) }
    else if (k === 'rush') Q.rush = v === '1';
    else if (k === 'care') Q.care = !Q.care;
    else if (k === 'next' && Q.svc.size) Q.step = Math.min(2, Q.step + 1);
    else if (k === 'back') Q.step = Math.max(0, Q.step - 1);
    renderQuote();
    if (k === 'next' || k === 'back') $('#quote').scrollIntoView({ behavior: 'smooth' });
  });
  $('#wizMain').addEventListener('input', e => {
    if (e.target.id === 'pagesRange') { Q.pages = +e.target.value; $('#pagesOut').textContent = `${Q.pages} ${tx('pages_u')}`; updateEstimate() }
    else if (e.target.form && e.target.form.id === 'quoteForm' && e.target.name in Q.c) Q.c[e.target.name] = e.target.value;
  });
  $('#estimate').addEventListener('click', e => { if (e.target.id === 'estReset') resetQ() });
  function quoteMessage() {
    const c = Q.c;
    return [`${tx('m_quote')}`, '', ...(Q.plan ? [`${tx('m_plan')}: ${Q.plan}`, ''] : []), `${tx('m_name')}: ${c.name}`, `${tx('m_email')}: ${c.email}`, `${tx('m_phone')}: ${c.phone || tx('m_none')}`, `${tx('m_biz')}: ${c.business || tx('m_none')}`, '', ...summaryLines().map(l => `- ${l}`), c.notes ? `\n${tx('m_notes')}: ${c.notes}` : ''].join('\n');
  }
  function quoteValid() { const f = $('#quoteForm'); if (!f) return false; if (f.elements.website.value) return false; if (!f.reportValidity()) { return false } return true }
  $('#wizMain').addEventListener('submit', e => { if (e.target.id !== 'quoteForm') return; e.preventDefault(); if (!quoteValid()) return; const subject = `MAREVA ${tx('m_quote')}${Q.plan ? ` - ${Q.plan}` : ''}`; deliver(subject, quoteMessage(), { name: Q.c.name, email: Q.c.email }) });
  $('#wizMain').addEventListener('click', e => { if (e.target.id === 'quoteWa' && quoteValid()) waOpen(quoteMessage()) });

  /* ============ sending (endpoint → mailto fallback / WhatsApp) ============ */
  async function deliver(subject, body, fields) {
    if (CONFIG.formEndpoint) {
      try { const r = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject, message: body, ...fields }) }); if (r.ok) { toast(tx('t_sent')); return } } catch (err) { }
    }
    toast(tx('t_open'));
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  function waOpen(text) { window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener') }

  /* ============ contact form ============ */
  function fillSelects() {
    $$('.sel-service').forEach(s => { const v = s.value; s.innerHTML = SEL.map(([k, t]) => `<option value="${k}">${L(t)}</option>`).join(''); s.value = v || 'web' });
  }
  const selLabel = k => L(SEL.find(s => s[0] === k)[1]);
  function contactMessage(f) {
    const d = new FormData(f);
    return [`${tx('m_name')}: ${d.get('name')}`, `${tx('m_email')}: ${d.get('email')}`, `${tx('m_phone')}: ${d.get('phone') || tx('m_none')}`, `${tx('m_biz')}: ${d.get('business') || tx('m_none')}`, `${tx('m_service')}: ${selLabel(d.get('service'))}`, '', `${tx('m_msg')}:`, d.get('message')].join('\n');
  }
  function contactValid(f) { if (f.elements.website.value) return false; if (!f.reportValidity()) { return false } return true }
  $('#contactForm').addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (!contactValid(f)) return; const d = new FormData(f); deliver(`MAREVA ${tx('m_enq')}: ${selLabel(d.get('service'))}`, contactMessage(f), { name: d.get('name'), email: d.get('email'), phone: d.get('phone') }) });
  $('#waSend').addEventListener('click', () => { const f = $('#contactForm'); if (contactValid(f)) waOpen(contactMessage(f)) });
  function setTab(t) { $$('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === t)); $('#contactForm').hidden = t !== 'msg'; $('#bookForm').hidden = t !== 'book' }
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
  function prefill(svc, msg) { setTab('msg'); $('#service').value = svc || 'unsure'; if (msg) $('#message').value = msg; $('#contact').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#message').focus({ preventScroll: true }), 700) }
  function renderDirect() {
    const links = [`<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`];
    if (CONFIG.whatsapp) links.push(`<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`);
    $('#direct').innerHTML = links.join('');
  }

  /* ============ booking ============ */
  const B = { day: null, slot: null };
  function nextDays(n) { const out = [], d = new Date(); while (out.length < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) out.push(new Date(d)) } return out }
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const loc = () => lang === 'sq' ? 'sq-AL' : 'en-GB';
  function renderBooking() {
    const days = nextDays(CONFIG.bookingDays);
    $('#dayChips').innerHTML = days.map(d => { const k = iso(d); return `<button type="button" class="filter ${B.day === k ? 'active' : ''}" data-day="${k}">${d.toLocaleDateString(loc(), { weekday: 'short' })}<small>${d.toLocaleDateString(loc(), { day: 'numeric', month: 'short' })}</small></button>` }).join('');
    $('#slotChips').innerHTML = CONFIG.slots.map(s => `<button type="button" class="filter ${B.slot === s ? 'active' : ''}" data-slot="${s}">${s}</button>`).join('');
  }
  $('#dayChips').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b) { B.day = b.dataset.day; renderBooking() } });
  $('#slotChips').addEventListener('click', e => { const b = e.target.closest('[data-slot]'); if (b) { B.slot = b.dataset.slot; renderBooking() } });
  function bookMessage(f) {
    const d = new FormData(f), dt = new Date(B.day + 'T12:00:00');
    return [tx('m_book'), '', `${tx('m_date')}: ${dt.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} (${B.day})`, `${tx('m_time')}: ${B.slot} (Europe/Tirane)`, `${tx('m_name')}: ${d.get('name')}`, `${tx('m_email')}: ${d.get('email')}`, `${tx('m_service')}: ${selLabel(d.get('service'))}`].join('\n');
  }
  function bookValid(f) { if (f.elements.website.value) return false; if (!B.day || !B.slot) { toast(tx('t_pick')); return false } return f.reportValidity() }
  $('#bookForm').addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (!bookValid(f)) return; const d = new FormData(f); deliver(`MAREVA ${tx('m_book')}: ${B.day} ${B.slot}`, bookMessage(f), { name: d.get('name'), email: d.get('email'), day: B.day, slot: B.slot }) });
  $('#waBook').addEventListener('click', () => { const f = $('#bookForm'); if (bookValid(f)) waOpen(bookMessage(f)) });

  /* ============ reveal on scroll ============ */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { let n = 0; es.forEach(e => { if (e.isIntersecting) { const t = e.target, d = n++ * 90; t.style.transitionDelay = d + 'ms'; t.classList.add('visible'); io.unobserve(t); setTimeout(() => { t.style.transitionDelay = '' }, 900 + d) } }) }, { threshold: .12 }) : null;
  function observe(root) { $$('.reveal:not(.visible)', root).forEach(el => io ? io.observe(el) : el.classList.add('visible')) }

  /* ============ nav, scroll, language ============ */
  const menuBtn = $('.menu-btn'), nav = $('#mainNav');
  menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); menuBtn.textContent = o ? '×' : '☰'; menuBtn.setAttribute('aria-label', o ? 'Close navigation' : 'Open navigation') });
  nav.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    const target = href && href.charAt(0) === '#' ? document.getElementById(href.slice(1)) : null;
    if (target) {
      e.preventDefault();
      const root = document.documentElement;
      const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const targetY = target.getBoundingClientRect().top + (window.scrollY || root.scrollTop) - scrollPadding;
      if (window.location.hash !== href) history.pushState(null, '', href);
      animateScrollTo(targetY, 3000);
    }
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
    menuBtn.setAttribute('aria-label', 'Open navigation');
  });
  const aboutFlipCard = $('#aboutFlipCard');
  let aboutPointerOver = false;
  let aboutCardFocused = false;
  function updateAboutFlip() {
    const flipped = aboutPointerOver || aboutCardFocused;
    aboutFlipCard.classList.toggle('is-flipped', flipped);
    $('#aboutPanelFront').setAttribute('aria-hidden', String(flipped));
    $('#aboutPanelBack').setAttribute('aria-hidden', String(!flipped));
  }
  aboutFlipCard.addEventListener('mouseenter', () => {
    aboutPointerOver = true;
    updateAboutFlip();
  });
  aboutFlipCard.addEventListener('mouseleave', () => {
    aboutPointerOver = false;
    updateAboutFlip();
  });
  aboutFlipCard.addEventListener('focusin', () => {
    aboutCardFocused = true;
    updateAboutFlip();
  });
  aboutFlipCard.addEventListener('focusout', e => {
    if (aboutFlipCard.contains(e.relatedTarget)) return;
    aboutCardFocused = false;
    updateAboutFlip();
  });
  const SECS = ['services', 'industries', 'work', 'pricing', 'finder', 'quote', 'about', 'faq', 'contact'];
  let tick = false;
  function onScroll() {
    tick = false; const h = document.documentElement;
    $('#progress').style.width = (h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1) * 100) + '%';
    $('#toTop').classList.toggle('show', h.scrollTop > 700);
    if (h.scrollTop < 900) $('.hero-art').style.setProperty('--sy', (h.scrollTop * .12) + 'px');
    let cur = ''; SECS.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 140) cur = id });
    $$('.links a:not(.nav-cta)').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll) } }, { passive: true });
  let scrollFrame = 0, savedScrollBehavior = '';
  function animateScrollTo(targetY, duration) {
    const root = document.documentElement;
    if (scrollFrame) cancelAnimationFrame(scrollFrame);
    else savedScrollBehavior = root.style.scrollBehavior;
    const startY = window.scrollY || root.scrollTop;
    const endY = Math.max(0, Math.min(targetY, root.scrollHeight - root.clientHeight));
    if (Math.abs(startY - endY) < 1) {
      scrollFrame = 0;
      root.style.scrollBehavior = savedScrollBehavior;
      return;
    }
    const startedAt = performance.now();
    root.style.scrollBehavior = 'auto';
    const animateScroll = now => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, startY + (endY - startY) * eased);
      if (progress < 1) scrollFrame = requestAnimationFrame(animateScroll);
      else {
        scrollFrame = 0;
        root.style.scrollBehavior = savedScrollBehavior;
      }
    };
    scrollFrame = requestAnimationFrame(animateScroll);
  }
  $('#toTop').addEventListener('click', () => animateScrollTo(0, 2000));
  $$('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('mareva-lang', lang) } catch (e) { } renderAll() }));

  function renderAll() {
    applyStatic(); renderMarquee(); renderServices(); renderInd(); renderProjects(); renderSteps(); renderPricing(); renderFaq(); renderFinder(); renderQuote(); fillSelects(); renderBooking(); renderDirect(); renderWa(); startRot();
  }
  $('#year').textContent = new Date().getFullYear();
  function renderWa() { if (!CONFIG.whatsapp) return; const u = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(tx('wa_msg'))}`; $$('.wa-link').forEach(a => { a.href = u }) }
  if (CONFIG.whatsapp) {
    $$('.wa-only').forEach(e => { e.hidden = false }); document.body.classList.add('has-fab'); $('#waSend').hidden = false; $('#waBook').hidden = false;
    let gone = false; try { gone = sessionStorage.getItem('mareva-wa-x') === '1' } catch (e) { }
    if (!gone) setTimeout(() => { $('#waPop').hidden = false }, 8000);
    $('#waPopX').addEventListener('click', () => { $('#waPop').hidden = true; try { sessionStorage.setItem('mareva-wa-x', '1') } catch (e) { } });
  }
  /* hover tilt + hero parallax (mouse devices only, skipped with reduced motion) */
  const motionOK = matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (motionOK) {
    [['#serviceGrid', '.service'], ['#priceGrid', '.price-card']].forEach(([sel, cls]) => {
      const g = $(sel);
      g.addEventListener('pointermove', e => {
        const c = e.target.closest(cls); if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); c.style.transition = 'transform .12s ease-out';
        c.style.transform = `perspective(900px) rotateX(${(.5 - y) * 6}deg) rotateY(${(x - .5) * 8}deg) translateY(-6px)`
      });
      g.addEventListener('pointerout', e => { const c = e.target.closest(cls); if (c && !c.contains(e.relatedTarget)) { c.style.transition = 'transform .4s ease'; c.style.transform = '' } });
    });
  }
  $$('.section-head,.intro,.about-copy,.contact-copy,.cta-inner,.faq-search').forEach(e => e.classList.add('reveal'));

  // Show the offer once per browser tab session, not on every refresh.
  const promo = $('#promoPopup');
  const promoClose = $('#promoClose');
  function closePromo() {
    if (promo) promo.hidden = true;
    try { sessionStorage.setItem('mareva-promo-seen', '1'); } catch (e) { }
  }
  if (promoClose) promoClose.addEventListener('click', closePromo);
  if (promo) {
    const countdown = $('#promoCountdown');
    const countdownUnits = {
      days: $('#promoDays'),
      hours: $('#promoHours'),
      minutes: $('#promoMinutes'),
      seconds: $('#promoSeconds')
    };
    const now = new Date();
    const countdownTarget = new Date(now.getFullYear(), 11, 25);
    if (countdownTarget <= now) countdownTarget.setFullYear(countdownTarget.getFullYear() + 1);
    function updateCountdown() {
      if (!countdown) return;
      const totalSeconds = Math.max(0, Math.floor((countdownTarget.getTime() - Date.now()) / 1000));
      countdownUnits.days.textContent = String(Math.floor(totalSeconds / 86400));
      countdownUnits.hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600));
      countdownUnits.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60));
      countdownUnits.seconds.textContent = String(totalSeconds % 60);
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    let seen = false;
    try { seen = sessionStorage.getItem('mareva-promo-seen') === '1'; } catch (e) { }
    if (!seen) setTimeout(() => {
      promo.hidden = false;
      try { sessionStorage.setItem('mareva-promo-seen', '1'); } catch (e) { }
    }, 650);
    const promoCta = $('#promoCta');
    if (promoCta) promoCta.addEventListener('click', closePromo);
  }

  // Optional batch translation service. It scans all bilingual content data,
  // including services, portfolio entries, FAQs, industries and static UI labels.
  // Provider credentials stay on your server.
  async function loadAutomaticTranslations() {
    if (!CONFIG.translationEndpoint) return;
    const roots = { T, SVC, SVCQ, FEATS, SEL, IND, PROJ, STEPS, PKG, FAQ, QZ, PKGWHY };
    const pairs = [];
    function walk(value, rootName, path = []) {
      if (Array.isArray(value)) {
        if (value.length === 2 && typeof value[0] === 'string' && typeof value[1] === 'string') {
          pairs.push({ rootName, path: path.concat(1), source: value[0] });
          return;
        }
        if (value.length === 2 && Array.isArray(value[0]) && Array.isArray(value[1]) &&
          value[0].every(x => typeof x === 'string') && value[1].every(x => typeof x === 'string')) {
          for (let i = 0; i < Math.min(value[0].length, value[1].length); i++) {
            pairs.push({ rootName, path: path.concat(1, i), source: value[0][i] });
          }
          return;
        }
        value.forEach((child, index) => walk(child, rootName, path.concat(index)));
        return;
      }
      if (value && typeof value === 'object') {
        Object.keys(value).forEach(key => walk(value[key], rootName, path.concat(key)));
      }
    }
    Object.entries(roots).forEach(([name, value]) => walk(value, name));
    if (!pairs.length) return;
    try {
      const response = await fetch(CONFIG.translationEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: 'en', target: 'sq', texts: pairs.map(item => item.source) })
      });
      if (!response.ok) return;
      const result = await response.json();
      if (!Array.isArray(result.translations) || result.translations.length !== pairs.length) return;
      pairs.forEach((item, index) => {
        const translated = result.translations[index];
        if (typeof translated !== 'string' || !translated.trim()) return;
        let parent = roots[item.rootName];
        item.path.slice(0, -1).forEach(part => { parent = parent[part]; });
        parent[item.path[item.path.length - 1]] = translated;
      });
    } catch (error) {
      console.warn('Automatic translation unavailable; using built-in translations.', error);
    }
  }
  loadAutomaticTranslations().finally(() => {
    renderAll(); ready = true; observe(document); onScroll();
  });
})();
