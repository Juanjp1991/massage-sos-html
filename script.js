// Czekamy, aż cały dokument HTML zostanie wczytany
document.addEventListener('DOMContentLoaded', () => {
    // --- Obsługa mobilnego menu (hamburger) ---
    const navToggle = document.querySelector('.header__toggle');
    const nav = document.querySelector('.nav');

    if (navToggle && nav) {
        navToggle.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
        });
    }

    // --- Zamykanie mobilnego menu po kliknięciu w link ---
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
            }
        });
    });

    // --- Dodawanie cienia do nagłówka podczas przewijania ---
    const header = document.querySelector('.header');

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // --- Proste tłumaczenia klienta ---
    const translations = {
        pl: {
            'language.label': 'Wybierz język',
            'nav.about': 'O mnie',
            'nav.offer': 'Oferta',
            'nav.reviews': 'Opinie',
            'nav.relaxZone': 'Strefa Relaksu',
            'nav.contact': 'Kontakt',
            'nav.cta': 'Zarezerwuj',
            'nav.ctaAria': 'Zarezerwuj wizytę online',
            'nav.toggle': 'Otwórz menu',
            'hero.title': 'Odnajdź wewnętrzny spokój – masaż kobido i relaksacyjny w Antwerpii',
            'hero.subtitle': 'W moim gabinecie każda kobieta odnajdzie chwilę dla siebie, ukojenie dla ciała i harmonię dla zmysłów. Pozwól sobie na luksus głębokiego relaksu.',
            'hero.primaryCta': 'Zarezerwuj wizytę',
            'hero.primaryCtaAria': 'Przejdź do sekcji rezerwacji',
            'hero.secondaryCta': 'Kup voucher',
            'about.heading': 'Zadbaj o ciało i duszę',
            'about.paragraph1': 'Nazywam się [Twoje Imię] i jestem certyfikowaną masażystką, dla której praca jest pasją. Moją misją jest tworzenie bezpiecznej przestrzeni, w której każda kobieta może poczuć się zaopiekowana. Wierzę, że dotyk ma uzdrawiającą moc, a regularny masaż to inwestycja w zdrowie, urodę i dobre samopoczucie.',
            'about.paragraph2': 'Specjalizuję się w masażu kobido, który jest naturalną alternatywą dla medycyny estetycznej, oraz w masażach relaksacyjnych, które pomagają zredukować stres i napięcie.',
            'about.imageAlt': 'Właścicielka gabinetu SOS Touch podczas pracy',
            'offer.heading': 'Moja oferta masaży',
            'offer.kobido.title': 'Masaż Kobido',
            'offer.kobido.description': 'Intensywny, liftingujący masaż twarzy, który stymuluje produkcję kolagenu, redukuje zmarszczki i poprawia owal twarzy. Prawdziwy rytuał piękna.',
            'offer.kobido.details': 'Czas: 75 min | Cena: 200 zł',
            'offer.relax.title': 'Masaż Relaksacyjny',
            'offer.relax.description': 'Delikatny masaż całego ciała z użyciem ciepłych olejków, który rozluźnia mięśnie, redukuje stres i przywraca wewnętrzną równowagę. Idealny na zmęczenie.',
            'offer.relax.details': 'Czas: 60 min | Cena: 150 zł',
            'offer.voucher.title': 'Pakiety & Vouchery',
            'offer.voucher.description': 'Podaruj bliskiej osobie chwilę relaksu. Vouchery dostępne na dowolny masaż lub kwotę. Przygotowuję też indywidualne pakiety masaży.',
            'offer.voucher.cta': 'Kup online',
            'offer.voucher.ctaAria': 'Kup voucher podarunkowy online',
            'reviews.heading': 'Opinie moich klientek',
            'reviews.quote1': `"Polecam, polecam, polecam ! Byłam już kilka razy na masażu w sos touch, choć uczę jogi i na codzień rozluźniam innych to sama zawsze jestem w biegu i robię milion rzeczy na raz...ale czasem moje baterie się wyczerpują, a jak lece na 1 % baterii to słowo S.O.S jest tym czego potrzebuje najbardziej ! wybieram numer do Kasi i ja już wiem, że będę zaopiekowana w 100 %. Już na samą myśl że mogę naolejkowana, wymasowana, posiedzieć w kocykach pijąc herbatkę buzia mi się cieszy."`,
            'reviews.quote1Footer': '– Katarzyna Kasia Mazuś (opinia z Facebooka)',
            'reviews.quote2': `"💗Z calego serducha POLECAM Wam Kasie💗 Kasia jest pelna pozytywnej energi,ktora jak skorzystasz z jej uslug masażu wyjdziesz totalnie rozluzniona z calkowitym innym super dobrym humorem no i oczywiscie z tak sama super dobra energia jaka Kasia posiada,calej tej energi swojej niestety tobie nie odda,bo musi miec na inne swoje klientki,ale uwierz mi wyjdziesz totalnie odmieniona. Po wizycie u Kasi nikt i nic cie nie zdenerwuje. Jeszcze raz z całego serducha POLECAM 💖"`,
            'reviews.quote2Footer': '– Agnieszka Aga (opinia z Facebooka)',
            'reviews.addReview': 'Dodaj swoją opinię',
            'blog.heading': 'Blog – porady na stres i relaks',
            'blog.post1.title': '5 sposobów na wieczorny relaks po ciężkim dniu',
            'blog.post1.excerpt': 'Odkryj proste techniki, które pomogą Ci wyciszyć umysł i zrelaksować ciało przed snem. Twoje małe, domowe SPA...',
            'blog.post2.title': 'Masaż kobido – dlaczego warto go spróbować?',
            'blog.post2.excerpt': 'Poznaj sekrety japońskiego liftingu twarzy. Dowiedz się, jakie korzyści przynosi regularne stosowanie masażu kobido i dla kogo jest on przeznaczony...',
            'blog.post3.title': 'Jak olejki eteryczne wpływają na Twoje samopoczucie?',
            'blog.post3.excerpt': 'Aromaterapia to potężne narzędzie w walce ze stresem. Zobacz, które olejki wybrać, aby poprawić nastrój, dodać energii lub ułatwić zasypianie...',
            'blog.share': 'Udostępnij',
            'blog.shareAria': 'Udostępnij artykuł na Facebooku',
            'instagram.heading': 'Znajdź mnie na Instagramie',
            'instagram.placeholder': 'Miejsce na Twój widget z Instagrama.',
            'contact.heading': 'Kontakt i rezerwacje',
            'contact.form.name': 'Imię',
            'contact.form.email': 'Email',
            'contact.form.message': 'Wiadomość',
            'contact.form.submit': 'Wyślij',
            'contact.booking.title': 'Umów się na wizytę',
            'contact.booking.description': 'Rezerwacje przyjmuję głównie przez system Booksy. To najszybszy sposób na znalezienie dogodnego terminu.',
            'contact.booking.cta': 'Zarezerwuj na Booksy',
            'contact.booking.ctaAria': 'Zarezerwuj wizytę poprzez Booksy',
            'contact.info.title': 'Dane kontaktowe',
            'contact.social.title': 'Znajdź mnie w social media',
            'contact.social.facebook': 'Profil SOS Touch na Facebooku',
            'contact.social.instagram': 'Profil SOS Touch na Instagramie',
            'contact.mapTitle': 'Mapa z lokalizacją gabinetu SOS Touch',
            'footer.copy': '&copy; 2025 SOS Touch – Masaże Kobido &amp; Relaksacyjne. Wszelkie prawa zastrzeżone.',
            'footer.credit': 'Projekt i wykonanie: mąż Adam :) '
        },
        en: {
            'language.label': 'Choose language',
            'nav.about': 'About',
            'nav.offer': 'Services',
            'nav.reviews': 'Reviews',
            'nav.relaxZone': 'Relax Zone',
            'nav.contact': 'Contact',
            'nav.cta': 'Book Now',
            'nav.ctaAria': 'Book an appointment online',
            'nav.toggle': 'Open menu',
            'hero.title': 'Find inner peace – Kobido and relaxation massage in Antwerp',
            'hero.subtitle': 'In my studio every woman finds a moment for herself, soothing for the body and harmony for the senses. Treat yourself to the luxury of deep relaxation.',
            'hero.primaryCta': 'Book a visit',
            'hero.primaryCtaAria': 'Jump to the booking section',
            'hero.secondaryCta': 'Buy voucher',
            'about.heading': 'Care for your body and soul',
            'about.paragraph1': 'My name is [Your Name] and I am a certified massage therapist whose work is pure passion. My mission is to create a safe space where every woman feels cared for. I believe in the healing power of touch and that regular massage is an investment in health, beauty, and wellbeing.',
            'about.paragraph2': 'I specialise in Kobido massage, a natural alternative to aesthetic medicine, and in relaxation massages that release stress and tension.',
            'about.imageAlt': 'Owner of the SOS Touch studio at work',
            'offer.heading': 'Massage services',
            'offer.kobido.title': 'Kobido Massage',
            'offer.kobido.description': 'An intensive, lifting facial massage that stimulates collagen production, softens wrinkles, and defines the face contour. A true beauty ritual.',
            'offer.kobido.details': 'Duration: 75 min | Price: 200 zł',
            'offer.relax.title': 'Relaxation Massage',
            'offer.relax.description': 'A gentle full-body massage with warm oils that loosens muscles, calms stress, and restores inner balance. Perfect for tired days.',
            'offer.relax.details': 'Duration: 60 min | Price: 150 zł',
            'offer.voucher.title': 'Packages & Gift Vouchers',
            'offer.voucher.description': 'Give a loved one a moment of calm. Vouchers are available for any massage or amount, and I prepare custom massage packages.',
            'offer.voucher.cta': 'Buy online',
            'offer.voucher.ctaAria': 'Buy a gift voucher online',
            'reviews.heading': 'Client testimonials',
            'reviews.quote1': '"Highly recommend! I have been to SOS Touch several times; even though I teach yoga and help others relax, I am always on the go doing a million things at once... but sometimes my batteries run empty, and when I am at 1% the word S.O.S. is exactly what I need! I dial Kasia\'s number and I already know I will be cared for 100%. Just the thought of being oiled, massaged, wrapped in blankets and sipping tea makes me smile."',
            'reviews.quote1Footer': '– Katarzyna Kasia Mazuś (review on Facebook)',
            'reviews.quote2': '"💗With all my heart I RECOMMEND Kasia💗 She is full of positive energy and after you experience her massage you walk out totally relaxed with an amazing mood, filled with the same wonderful energy she has. She cannot give you all of it because she needs it for other clients, but believe me, you will leave transformed. After visiting Kasia, nothing and no one will upset you. Once more, highly recommended with all my heart 💖"',
            'reviews.quote2Footer': '– Agnieszka Aga (review on Facebook)',
            'reviews.addReview': 'Leave your review',
            'blog.heading': 'Blog – tips for stress and relaxation',
            'blog.post1.title': '5 ways to unwind in the evening after a tough day',
            'blog.post1.excerpt': 'Discover simple techniques that calm your mind and relax your body before sleep. Your at-home mini SPA...',
            'blog.post2.title': 'Kobido massage – why you should try it',
            'blog.post2.excerpt': 'Learn the secrets of the Japanese facial lift. Find out what benefits regular Kobido massage brings and who it is for...',
            'blog.post3.title': 'How essential oils influence your wellbeing',
            'blog.post3.excerpt': 'Aromatherapy is a powerful tool against stress. See which oils lift your mood, add energy, or help you fall asleep...',
            'blog.share': 'Share',
            'blog.shareAria': 'Share the article on Facebook',
            'instagram.heading': 'Find me on Instagram',
            'instagram.placeholder': 'Space for your Instagram widget.',
            'contact.heading': 'Contact & bookings',
            'contact.form.name': 'Name',
            'contact.form.email': 'Email',
            'contact.form.message': 'Message',
            'contact.form.submit': 'Send',
            'contact.booking.title': 'Book an appointment',
            'contact.booking.description': 'I mainly take reservations through the Booksy system. It\'s the fastest way to find a convenient time.',
            'contact.booking.cta': 'Book via Booksy',
            'contact.booking.ctaAria': 'Book your visit through Booksy',
            'contact.info.title': 'Contact details',
            'contact.social.title': 'Find me on social media',
            'contact.social.facebook': 'SOS Touch profile on Facebook',
            'contact.social.instagram': 'SOS Touch profile on Instagram',
            'contact.mapTitle': 'Map showing the SOS Touch studio location',
            'footer.copy': '&copy; 2025 SOS Touch – Kobido &amp; Relaxation Massages. All rights reserved.',
            'footer.credit': 'Design & development: husband Adam :) '
        },
        nl: {
            'language.label': 'Kies taal',
            'nav.about': 'Over mij',
            'nav.offer': 'Aanbod',
            'nav.reviews': 'Beoordelingen',
            'nav.relaxZone': 'Relaxzone',
            'nav.contact': 'Contact',
            'nav.cta': 'Boek nu',
            'nav.ctaAria': 'Boek online een afspraak',
            'nav.toggle': 'Menu openen',
            'hero.title': 'Vind je innerlijke rust – Kobido- en ontspanningsmassage in Antwerpen',
            'hero.subtitle': 'In mijn praktijk vindt elke vrouw een moment voor zichzelf, verzachting voor het lichaam en harmonie voor de zintuigen. Gun jezelf de luxe van diepe ontspanning.',
            'hero.primaryCta': 'Plan een bezoek',
            'hero.primaryCtaAria': 'Ga naar het reserveringsgedeelte',
            'hero.secondaryCta': 'Koop cadeaubon',
            'about.heading': 'Zorg voor je lichaam en ziel',
            'about.paragraph1': 'Ik heet [Je naam] en ik ben een gecertificeerde massagetherapeute voor wie dit werk pure passie is. Mijn missie is een veilige ruimte creëren waarin elke vrouw zich verzorgd voelt. Ik geloof dat aanraking genezende kracht heeft en dat een regelmatige massage een investering is in gezondheid, schoonheid en welzijn.',
            'about.paragraph2': 'Ik ben gespecialiseerd in Kobido-massage, een natuurlijk alternatief voor esthetische geneeskunde, en in ontspanningsmassages die stress en spanning verminderen.',
            'about.imageAlt': 'Eigenares van SOS Touch aan het werk',
            'offer.heading': 'Massageaanbod',
            'offer.kobido.title': 'Kobido-massage',
            'offer.kobido.description': 'Een intensieve, liftende gezichtsmassage die de collageenaanmaak stimuleert, rimpels verzacht en de gezichtslijn verbetert. Een echt schoonheidsritueel.',
            'offer.kobido.details': 'Duur: 75 min | Prijs: 200 zł',
            'offer.relax.title': 'Ontspanningsmassage',
            'offer.relax.description': 'Een zachte lichaamsmassage met warme oliën die spieren losmaakt, stress vermindert en je innerlijke balans herstelt. Ideaal tegen vermoeidheid.',
            'offer.relax.details': 'Duur: 60 min | Prijs: 150 zł',
            'offer.voucher.title': 'Pakketten & Cadeaubonnen',
            'offer.voucher.description': 'Geef een geliefde een moment van rust. Vouchers zijn beschikbaar voor elke massage of bedrag en ik stel ook persoonlijke massagepakketten samen.',
            'offer.voucher.cta': 'Koop online',
            'offer.voucher.ctaAria': 'Koop online een cadeaubon',
            'reviews.heading': 'Ervaringen van klanten',
            'reviews.quote1': '"Aanrader, aanrader, aanrader! Ik ben al meerdere keren bij SOS Touch geweest; hoewel ik yoga lesgeef en dagelijks anderen help ontspannen, ben ik zelf altijd in de weer en doe ik duizend dingen tegelijk... maar soms raakt mijn batterij leeg en zodra ik op 1% sta is S.O.S. precies wat ik nodig heb! Ik bel Kasia en ik weet dat er voor mij voor 100% gezorgd wordt. Alleen al de gedachte dat ik ingeolied, gemasseerd en in dekentjes gewikkeld thee kan drinken tovert een glimlach op mijn gezicht."',
            'reviews.quote1Footer': '– Katarzyna Kasia Mazuś (review op Facebook)',
            'reviews.quote2': '"💗Vanuit het diepst van mijn hart BEVEEL ik Kasia AAN💗 Ze zit vol positieve energie en zodra je van haar massage geniet loop je helemaal ontspannen naar buiten, met een fantastisch goed humeur en dezelfde prachtige energie die Kasia bezit. Ze kan niet al haar energie aan jou geven, want ze heeft ook andere klanten, maar geloof me: je vertrekt helemaal veranderd. Na een bezoek bij Kasia kan niemand of niets je nog van streek maken. Nogmaals, met heel mijn hart AANBEVOLEN 💖"',
            'reviews.quote2Footer': '– Agnieszka Aga (review op Facebook)',
            'reviews.addReview': 'Laat je beoordeling achter',
            'blog.heading': 'Blog – tips tegen stress en voor ontspanning',
            'blog.post1.title': "5 manieren om 's avonds te ontspannen na een zware dag",
            'blog.post1.excerpt': 'Ontdek eenvoudige technieken die je geest kalmeren en je lichaam ontspannen voor het slapengaan. Jouw kleine thuis-spa...',
            'blog.post2.title': 'Kobido-massage – waarom je het moet proberen?',
            'blog.post2.excerpt': 'Ontdek de geheimen van de Japanse gezichtslift. Lees welke voordelen regelmatige Kobido-massages geven en voor wie ze bedoeld zijn...',
            'blog.post3.title': 'Hoe etherische oliën je welzijn beïnvloeden?',
            'blog.post3.excerpt': 'Aromatherapie is een krachtig middel tegen stress. Bekijk welke oliën je humeur verbeteren, energie geven of helpen in slaap te vallen...',
            'blog.share': 'Deel',
            'blog.shareAria': 'Deel het artikel op Facebook',
            'instagram.heading': 'Vind me op Instagram',
            'instagram.placeholder': 'Plaats voor je Instagram-widget.',
            'contact.heading': 'Contact & reserveringen',
            'contact.form.name': 'Naam',
            'contact.form.email': 'E-mail',
            'contact.form.message': 'Bericht',
            'contact.form.submit': 'Verstuur',
            'contact.booking.title': 'Maak een afspraak',
            'contact.booking.description': 'Ik werk vooral met het Booksy-systeem voor reserveringen. Dat is de snelste manier om een geschikt tijdstip te vinden.',
            'contact.booking.cta': 'Boek via Booksy',
            'contact.booking.ctaAria': 'Boek je bezoek via Booksy',
            'contact.info.title': 'Contactgegevens',
            'contact.social.title': 'Volg me op social media',
            'contact.social.facebook': 'SOS Touch-profiel op Facebook',
            'contact.social.instagram': 'SOS Touch-profiel op Instagram',
            'contact.mapTitle': 'Kaart met de locatie van studio SOS Touch',
            'footer.copy': '&copy; 2025 SOS Touch – Kobido- en ontspanningsmassages. Alle rechten voorbehouden.',
            'footer.credit': 'Ontwerp en realisatie: echtgenoot Adam :) '
        }
    };

    const htmlLangMap = {
        pl: 'pl',
        en: 'en',
        nl: 'nl'
    };

    const languageSwitcher = document.querySelector('.language-switcher');
    const languageButtons = document.querySelectorAll('.language-switcher__btn');
    const textElements = document.querySelectorAll('[data-i18n]');
    const attrElements = document.querySelectorAll('[data-i18n-attr]');

    const safeGet = (key) => {
        try {
            return localStorage.getItem(key);
        } catch (error) {
            return null;
        }
    };

    const safeSet = (key, value) => {
        try {
            localStorage.setItem(key, value);
        } catch (error) {
            // Ignorujemy błędy związane z prywatnością
        }
    };

    const setLanguage = (lang) => {
        const targetLang = translations[lang] ? lang : 'pl';

        document.documentElement.setAttribute('lang', htmlLangMap[targetLang]);

        textElements.forEach(element => {
            const key = element.dataset.i18n;
            if (!key) {
                return;
            }

            const translation = translations[targetLang][key];
            if (!translation) {
                return;
            }

            if (element.dataset.i18nType === 'html') {
                element.innerHTML = translation;
            } else {
                element.textContent = translation;
            }
        });

        attrElements.forEach(element => {
            const mapping = element.dataset.i18nAttr;
            if (!mapping) {
                return;
            }

            mapping.split(',').forEach(pair => {
                const [attr, attrKey] = pair.split(':').map(part => part.trim());
                if (!attr || !attrKey) {
                    return;
                }

                const translation = translations[targetLang][attrKey];
                if (translation) {
                    element.setAttribute(attr, translation);
                }
            });
        });

        languageButtons.forEach(button => {
            button.classList.toggle('language-switcher__btn--active', button.dataset.lang === targetLang);
            if (button.dataset.lang === targetLang) {
                button.setAttribute('aria-pressed', 'true');
            } else {
                button.setAttribute('aria-pressed', 'false');
            }
        });

        safeSet('preferredLanguage', targetLang);
    };

    if (languageSwitcher) {
        languageSwitcher.addEventListener('click', (event) => {
            const target = event.target.closest('.language-switcher__btn');
            if (!target) {
                return;
            }

            event.preventDefault();
            const { lang } = target.dataset;
            if (!lang) {
                return;
            }

            setLanguage(lang);
        });
    }

    window.setSiteLanguage = setLanguage;

    const storedLanguage = safeGet('preferredLanguage');
    setLanguage(storedLanguage || 'pl');
});
