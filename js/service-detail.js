(() => {
  'use strict';

  // service.html reads the service key from its query string and renders this data.
  const services = {
    web: {
      title: ['Website development', 'Zhvillim faqesh web'],
      description: [
        'Your website is often the first conversation a customer has with your business. We create clear, responsive websites and online stores that explain what you offer and make it easy for people to take the next step.',
        'Faqja jote është shpesh biseda e parë që një klient ka me biznesin tënd. Ne krijojmë faqe të qarta dhe responsive, si dhe dyqane online që tregojnë çfarë ofron dhe e bëjnë të lehtë hapin e radhës.'
      ],
      detailTitle: ['Designed to make every visit count', 'Dizajnuar që çdo vizitë të ketë vlerë'],
      detailText: [
        'We start by understanding your audience and what they need to know. Then we shape the pages, content and calls to action into a clear journey—so customers can find answers, trust your business and get in touch with confidence.',
        'Nisim duke kuptuar audiencën dhe çfarë informacioni i nevojitet. Më pas organizojmë faqet, përmbajtjen dhe thirrjet për veprim në një rrugëtim të qartë, që klientët të gjejnë përgjigje, t’i besojnë biznesit dhe të kontaktojnë me siguri.'
      ],
      detailText2: [
        'We can help with the structure, content, visual design and the practical details behind the scenes. Whether you need a small service website or a larger online store, we plan for the way you work today and leave room for the site to grow with your business.',
        'Të ndihmojmë me strukturën, përmbajtjen, dizajnin vizual dhe detajet praktike në prapaskenë. Qoftë se të duhet një faqe e vogël shërbimesh apo një dyqan online më i madh, planifikojmë sipas mënyrës si punon sot biznesi yt dhe lëmë hapësirë për zhvillim.'
      ],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
      alt: ['A website dashboard displayed on a laptop', 'Paneli i një faqeje web në ekranin e laptopit'],
      image2: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
      alt2: ['A developer working on a website', 'Një zhvillues duke punuar në një faqe web'],
      highlights: [
        ['A design shaped around your brand and customers', 'Dizajn i krijuar rreth brandit dhe klientëve të tu'],
        ['A smooth experience on phones, tablets and computers', 'Përvojë e lehtë në telefona, tableta dhe kompjuterë'],
        ['Clear pages, contact forms and useful integrations', 'Faqe të qarta, formularë kontakti dhe integrime praktike'],
        ['Solid foundations for speed, search and accessibility', 'Themele të mira për shpejtësi, kërkim dhe aksesueshmëri']
      ]
    },
    auto: {
      title: ['Business automation', 'Automatizim biznesi'],
      description: [
        'Free your team from repetitive admin. We map the steps that slow work down, connect the tools you already use and automate routine updates, reminders and handoffs.',
        'Çliro ekipin nga detyrat administrative që përsëriten. Hartëzojmë hapat që ngadalësojnë punën, lidhim mjetet që përdorni dhe automatizojmë përditësimet, kujtesat dhe kalimin e detyrave.'
      ],
      detailTitle: ['Make everyday work flow better', 'Përmirëso rrjedhën e punës së përditshme'],
      detailText: [
        'Automation should make work simpler, not add another system to manage. We focus on the tasks your team repeats most, agree on the right checkpoints and build dependable workflows that are easy to understand and maintain.',
        'Automatizimi duhet ta thjeshtojë punën, jo të shtojë një sistem tjetër për t’u menaxhuar. Përqendrohemi te detyrat që ekipi përsërit më shpesh, përcaktojmë kontrollet e duhura dhe ndërtojmë procese të besueshme e të lehta për t’u mirëmbajtur.'
      ],
      detailText2: [
        'We can begin with one time-consuming process, test the improvement with your team and then expand where it makes sense. This keeps the change manageable and helps ensure that notifications, handoffs and connected data support the way people actually work.',
        'Mund të nisim me një proces që kërkon shumë kohë, ta provojmë përmirësimin me ekipin dhe më pas ta zgjerojmë aty ku ka kuptim. Kështu ndryshimi mbetet i menaxhueshëm dhe njoftimet, kalimi i detyrave e të dhënat e lidhura mbështesin mënyrën reale të punës.'
      ],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85',
      alt: ['A team planning a workflow together', 'Një ekip që planifikon së bashku një proces pune'],
      image2: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
      alt2: ['Colleagues collaborating around a laptop', 'Kolegë që bashkëpunojnë rreth një laptopi'],
      highlights: [
        ['A practical review of your current process', 'Analizë praktike e procesit aktual'],
        ['Connections between the tools your team already uses', 'Lidhje mes mjeteve që përdor tashmë ekipi'],
        ['Automatic notifications, follow-ups and data syncing', 'Njoftime, ndjekje dhe sinkronizim të dhënash automatikisht'],
        ['Clear documentation and a confident team handover', 'Dokumentim i qartë dhe kalim i sigurt te ekipi']
      ]
    },
    plat: {
      title: ['Digital platforms', 'Platforma dixhitale'],
      description: [
        'When off-the-shelf tools do not fit, a purpose-built platform can bring your process into one simple place. We build portals, booking experiences, dashboards and web apps around the people who use them.',
        'Kur mjetet e gatshme nuk përshtaten, një platformë e krijuar posaçërisht mund ta sjellë procesin në një vend të thjeshtë. Ndërtojmë portale, përvoja rezervimi, panele dhe aplikacione web sipas nevojave të përdoruesve.'
      ],
      detailTitle: ['One useful place for your process', 'Një vend praktik për proceset e tua'],
      detailText: [
        'We plan the experience around real users and the steps they need to complete. From the first sketch to launch, we prioritise clear navigation, useful information and the right integrations, then refine the product with your feedback.',
        'Planifikojmë përvojën rreth përdoruesve dhe hapave që duhet të kryejnë. Nga skica e parë deri në publikim, përparësi kanë navigimi i qartë, informacioni praktik dhe integrimet e duhura; më pas e përmirësojmë produktin me komentet e tua.'
      ],
      detailText2: [
        'The result can bring bookings, requests, internal tasks or reporting together in one dependable tool. We define what each user needs to see, consider privacy and access from the start, and make sure your team knows how to use and manage the platform.',
        'Rezultati mund të bashkojë rezervimet, kërkesat, detyrat e brendshme ose raportimin në një mjet të besueshëm. Përcaktojmë çfarë duhet të shohë secili përdorues, mendojmë për privatësinë dhe aksesin që në fillim dhe sigurohemi që ekipi të dijë ta përdorë platformën.'
      ],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
      alt: ['A digital dashboard with charts and reporting', 'Panel dixhital me grafikë dhe raporte'],
      image2: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
      alt2: ['A person using a digital product on a laptop', 'Një person që përdor një produkt dixhital në laptop'],
      highlights: [
        ['Customer and staff portals with the right access', 'Portale për klientë dhe staf me aksesin e duhur'],
        ['Booking, scheduling and service request flows', 'Procese për rezervime, orare dhe kërkesa shërbimi'],
        ['Dashboards that make useful information easy to see', 'Panele që e bëjnë informacionin praktik të lehtë për t’u parë'],
        ['Integrations that fit your existing setup', 'Integrime që përshtaten me sistemet ekzistuese']
      ]
    },
    crm: {
      title: ['CRM solutions', 'Zgjidhje CRM'],
      description: [
        'Keep customer conversations organised and make sure promising enquiries do not get lost. We shape your CRM around your team, from the first lead to follow-up and reporting.',
        'Mbaji bisedat me klientët të organizuara dhe sigurohu që kërkesat me potencial të mos humbasin. Përshtatim CRM-në sipas ekipit, nga kontakti i parë te ndjekja dhe raportimi.'
      ],
      detailTitle: ['Turn follow-ups into lasting relationships', 'Ktheji ndjekjet në marrëdhënie të qëndrueshme'],
      detailText: [
        'A useful CRM gives your team a shared, up-to-date view of every conversation. We help organise the information you collect, define simple stages and reminders, and make it easier to see what needs attention next.',
        'Një CRM praktik i jep ekipit një pamje të përbashkët dhe të përditësuar të çdo bisede. Të ndihmojmë të organizosh informacionin, të përcaktosh faza dhe kujtesa të thjeshta, si dhe të dallosh më lehtë çfarë kërkon vëmendje.'
      ],
      detailText2: [
        'We tailor the setup to your sales or service process instead of forcing your team into a generic template. Contacts, notes, tasks and reports can be arranged to give everyone a clearer picture of customer needs and the next useful action.',
        'Përshtatim konfigurimin sipas procesit të shitjes ose shërbimit, pa e detyruar ekipin të përdorë një model të përgjithshëm. Kontaktet, shënimet, detyrat dhe raportet organizohen për t’i dhënë secilit një pamje më të qartë të nevojave të klientëve dhe hapit të radhës.'
      ],
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=85',
      alt: ['A team reviewing customer information on a screen', 'Një ekip që shqyrton informacionin e klientëve në ekran'],
      image2: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85',
      alt2: ['A team discussing customer follow-up', 'Një ekip që diskuton ndjekjen e klientëve'],
      highlights: [
        ['A clear pipeline for leads and customers', 'Rrjedhë e qartë për kontaktet dhe klientët'],
        ['Follow-up reminders and tasks for your team', 'Kujtesa dhe detyra për ndjekje për ekipin'],
        ['Website enquiries connected to your CRM', 'Kërkesa nga faqja të lidhura me CRM-në'],
        ['Useful team views, reports and onboarding', 'Pamje dhe raporte praktike, si dhe trajnim për ekipin']
      ]
    },
    brand: {
      title: ['Brand & visual design', 'Brand dhe dizajn vizual'],
      description: [
        'A consistent visual identity helps people recognise and trust your business. We bring your logo, colours, typography and everyday digital materials together in a thoughtful, usable design system.',
        'Një identitet vizual i qëndrueshëm i ndihmon njerëzit ta njohin dhe t’i besojnë biznesit tënd. Bashkojmë logon, ngjyrat, tipografinë dhe materialet dixhitale në një sistem dizajni të menduar dhe praktik.'
      ],
      detailTitle: ['A recognizable look, used consistently', 'Një pamje dalluese dhe e qëndrueshme'],
      detailText: [
        'Good brand design is more than a logo. We create a flexible visual language and practical guidelines, so your website, social posts and customer materials feel like they belong to the same business.',
        'Dizajni i mirë i brandit është më shumë se një logo. Krijojmë një gjuhë vizuale fleksibël dhe udhëzime praktike, që faqja, postimet në rrjete sociale dhe materialet për klientët të duken pjesë e të njëjtit biznes.'
      ],
      detailText2: [
        'We explore the qualities that make your business distinctive, then turn that direction into choices your team can use consistently. The finished identity is designed to work across digital and print materials, with reusable assets that make future updates easier.',
        'Eksplorojmë veçoritë që e dallojnë biznesin tënd dhe i kthejmë ato në zgjedhje që ekipi mund t’i përdorë në mënyrë të qëndrueshme. Identiteti përfundimtar funksionon në materiale dixhitale dhe të printuara, me elemente të ripërdorshme që e lehtësojnë përditësimin.'
      ],
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=85',
      alt: ['A collection of visual identity and design materials', 'Materiale të identitetit vizual dhe dizajnit'],
      image2: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=85',
      alt2: ['A designer creating a visual concept', 'Një dizajner duke krijuar një koncept vizual'],
      highlights: [
        ['A distinctive logo and considered colour palette', 'Logo dalluese dhe paletë ngjyrash e menduar'],
        ['Typography and clear brand guidelines', 'Tipografi dhe udhëzues të qartë për brandin'],
        ['Reusable social media and presentation templates', 'Shabllone të ripërdorshme për rrjete sociale dhe prezantime'],
        ['A polished set of assets ready for your website', 'Materiale të kuruara, gati për faqen tënde']
      ]
    },
    support: {
      title: ['Ongoing support', 'Mbështetje e vazhdueshme'],
      description: [
        'Your digital tools should keep working as your business changes. We provide thoughtful ongoing care, from updates and backups to small improvements and a reliable person to contact.',
        'Mjetet dixhitale duhet të vazhdojnë të funksionojnë ndërsa biznesi yt ndryshon. Ofrojmë kujdes të vazhdueshëm, nga përditësimet dhe kopjet rezervë te përmirësimet e vogla dhe një kontakt të besueshëm.'
      ],
      detailTitle: ['Reliable care as your business grows', 'Kujdes i besueshëm ndërsa biznesi yt rritet'],
      detailText: [
        'You do not have to wait for a problem to get help. Regular checks and small, considered updates keep your website or system in good shape, while a familiar point of contact helps you plan what to improve next.',
        'Nuk ke pse të presësh derisa të shfaqet një problem për të kërkuar ndihmë. Kontrollet e rregullta dhe përditësimet e menduara e mbajnë faqen ose sistemin në gjendje të mirë, ndërsa një kontakt i njohur të ndihmon të planifikosh përmirësimet e radhës.'
      ],
      detailText2: [
        'Support can be shaped around your needs, from occasional updates to a regular care plan. We can help review performance, keep key software current, make small content changes and identify sensible improvements before they become urgent fixes.',
        'Mbështetja përshtatet sipas nevojave të tua, nga përditësimet e rastit deri te një plan i rregullt mirëmbajtjeje. Mund të shqyrtojmë performancën, të përditësojmë programet kryesore, të bëjmë ndryshime të vogla në përmbajtje dhe të identifikojmë përmirësime përpara se të bëhen urgjente.'
      ],
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=85',
      alt: ['A professional reviewing a digital project plan', 'Një profesionist që shqyrton planin e një projekti dixhital'],
      image2: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
      alt2: ['A team reviewing work together', 'Një ekip që shqyrton punën së bashku'],
      highlights: [
        ['Updates and routine security checks', 'Përditësime dhe kontrolle të rregullta sigurie'],
        ['Backups and uptime monitoring', 'Kopje rezervë dhe monitorim funksionimi'],
        ['Content changes and practical improvements', 'Ndryshime të përmbajtjes dhe përmirësime praktike'],
        ['A direct contact when questions come up', 'Kontakt i drejtpërdrejtë kur lindin pyetje']
      ]
    }
  };

  const langButtons = [...document.querySelectorAll('[data-lang]')];
  const menu = document.getElementById('detailNav');
  const menuButton = document.getElementById('detailMenuBtn');
  const toTopButton = document.getElementById('detailToTop');
  const language = (() => {
    try {
      const saved = localStorage.getItem('mareva-lang');
      return saved === 'sq' ? 'sq' : 'en';
    } catch (error) {
      return 'en';
    }
  })();
  let currentLanguage = language;

  function render() {
    const id = new URLSearchParams(window.location.search).get('service');
    const service = services[id] || services.web;
    const index = currentLanguage === 'sq' ? 1 : 0;
    const whatsappMessage = currentLanguage === 'sq'
      ? `Përshëndetje MAREVA! Dua të di më shumë për shërbimin: ${service.title[index]}.`
      : `Hi MAREVA! I'd like to know more about: ${service.title[index]}.`;
    const whatsappUrl = `https://wa.me/355673969737?text=${encodeURIComponent(whatsappMessage)}`;
    document.documentElement.lang = currentLanguage;
    document.title = `${service.title[index]} — MAREVA`;
    document.getElementById('detailYear').textContent = new Date().getFullYear();
    document.querySelector('.service-whatsapp-fab').href = whatsappUrl;
    langButtons.forEach(button => button.classList.toggle('on', button.dataset.lang === currentLanguage));
    document.querySelectorAll('[data-en][data-sq]').forEach(element => {
      element.textContent = element.dataset[currentLanguage];
    });

    document.getElementById('serviceDetail').innerHTML = `
      <div class="wrap">
        <a class="service-back" href="../index.html#services">${currentLanguage === 'sq' ? '← Kthehu te shërbimet' : '← Back to services'}</a>
        <div class="service-detail-grid">
          <div class="service-detail-copy">
            <div class="kicker">${currentLanguage === 'sq' ? 'Shërbimet tona' : 'Our services'}</div>
            <h1>${service.title[index]}</h1>
            <p class="service-detail-lead">${service.description[index]}</p>
            <h2>${currentLanguage === 'sq' ? 'Si mund të të ndihmojmë' : 'How we can help'}</h2>
            <ul class="service-detail-list">${service.highlights.map(item => `<li>${item[index]}</li>`).join('')}</ul>
            <div class="actions">
              <a class="btn btn-ghost" href="../index.html#services">${currentLanguage === 'sq' ? 'Shiko të gjitha shërbimet' : 'Explore all services'}</a>
            </div>
          </div>
          <div class="service-detail-visual">
            <img src="${service.image}" alt="${service.alt[index]}" loading="eager">
            <span class="service-visual-note">${currentLanguage === 'sq' ? 'Zgjidhje dixhitale, të menduara për biznesin tënd.' : 'Digital solutions, thoughtfully made for your business.'}</span>
          </div>
        </div>
        <div class="service-detail-extra">
          <img src="${service.image2}" alt="${service.alt2[index]}" loading="lazy">
          <div class="service-detail-extra-copy">
            <div class="kicker">${currentLanguage === 'sq' ? 'Qasje e kujdesshme' : 'A thoughtful approach'}</div>
            <h2>${service.detailTitle[index]}</h2>
            <p>${service.detailText[index]}</p>
            <p>${service.detailText2[index]}</p>
          </div>
        </div>
      </div>`;
  }

  menuButton.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuButton.textContent = isOpen ? '×' : '☰';
  });
  function updateToTopButton() {
    toTopButton.classList.toggle('show', window.scrollY > 700);
  }
  addEventListener('scroll', updateToTopButton, { passive: true });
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
  toTopButton.addEventListener('click', () => animateScrollTo(0, 2000));
  updateToTopButton();
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) {
      menu.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      menuButton.textContent = '☰';
    }
  });
  langButtons.forEach(button => button.addEventListener('click', () => {
    currentLanguage = button.dataset.lang;
    try {
      localStorage.setItem('mareva-lang', currentLanguage);
    } catch (error) {
      // The selected language still applies for this page when storage is unavailable.
    }
    render();
  }));
  render();
})();
