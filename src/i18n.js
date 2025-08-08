import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        client: "Book Now",
        waiter: "Be a Waiter",
        admin: "Admin",
        language: "Language"
      },
      hero: {
        title: "Don't wait in line. Let someone else do it.",
        subtitle: "Skip the queue at Berlin's hottest nightclubs. Our verified waiters hold your spot while you arrive fresh and ready to party.",
        bookNow: "Book Now",
        becomeWaiter: "Become a Waiter",
        watchDemo: "Watch Demo"
      },
      howItWorks: {
        title: "How it works",
        subtitle: "Simple, secure, and stress-free",
        step1: {
          title: "Choose club & time",
          description: "Select your preferred Berlin nightclub and arrival time"
        },
        step2: {
          title: "Pay securely",
          description: "Safe payment via Stripe - only charged when confirmed"
        },
        step3: {
          title: "We wait - you arrive fresh",
          description: "Our verified waiters hold your spot, you show up just in time"
        }
      },
      pricing: {
        title: "Transparent Pricing",
        subtitle: "Pay only for the time you need",
        weekdays: "Monday - Thursday",
        weekends: "Friday - Sunday",
        perMinutes: "per 30 minutes"
      },
      waitlist: {
        title: "Join the Waitlist",
        subtitle: "Be the first to know when we launch in your favorite clubs",
        emailPlaceholder: "Enter your email",
        citySelect: "Select preferred club",
        joinButton: "Join Waitlist",
        successMessage: "Thanks for joining! We'll keep you updated."
      },
      footer: {
        slogan: "Skip the queue. Arrive fresh.",
        legal: "Legal",
        terms: "Terms of Service",
        privacy: "Privacy Policy",
        imprint: "Imprint",
        contact: "Contact",
        support: "Support",
        help: "Help Center",
        about: "About Us"
      }
    }
  },
  de: {
    translation: {
      nav: {
        home: "Startseite",
        client: "Jetzt Buchen",
        waiter: "Waiter werden",
        admin: "Admin",
        language: "Sprache"
      },
      hero: {
        title: "Nie wieder anstehen. Lass andere für dich warten.",
        subtitle: "Überspring die Warteschlange in Berlins angesagtesten Clubs. Unsere verifizierten Waiter halten deinen Platz, während du frisch und bereit zum Feiern ankommst.",
        bookNow: "Jetzt Buchen",
        becomeWaiter: "Waiter werden",
        watchDemo: "Demo ansehen"
      },
      howItWorks: {
        title: "So funktioniert's",
        subtitle: "Einfach, sicher und stressfrei",
        step1: {
          title: "Club & Zeit wählen",
          description: "Wähle deinen bevorzugten Berliner Club und Ankunftszeit"
        },
        step2: {
          title: "Sicher bezahlen",
          description: "Sichere Zahlung über Stripe - nur bei Bestätigung belastet"
        },
        step3: {
          title: "Wir warten - du kommst frisch an",
          description: "Unsere verifizierten Waiter halten deinen Platz, du erscheinst pünktlich"
        }
      },
      pricing: {
        title: "Transparente Preise",
        subtitle: "Zahle nur für die Zeit, die du brauchst",
        weekdays: "Montag - Donnerstag",
        weekends: "Freitag - Sonntag",
        perMinutes: "pro 30 Minuten"
      },
      waitlist: {
        title: "Zur Warteliste",
        subtitle: "Sei der Erste, der erfährt, wann wir in deinen Lieblings-Clubs starten",
        emailPlaceholder: "E-Mail eingeben",
        citySelect: "Bevorzugten Club wählen",
        joinButton: "Warteliste beitreten",
        successMessage: "Danke fürs Mitmachen! Wir halten dich auf dem Laufenden."
      },
      footer: {
        slogan: "Warteschlange überspringen. Frisch ankommen.",
        legal: "Rechtliches",
        terms: "Nutzungsbedingungen",
        privacy: "Datenschutz",
        imprint: "Impressum",
        contact: "Kontakt",
        support: "Support",
        help: "Hilfe-Center",
        about: "Über uns"
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        client: "Réserver",
        waiter: "Devenir Serveur",
        admin: "Admin",
        language: "Langue"
      },
      hero: {
        title: "Ne faites plus la queue. Laissez quelqu'un d'autre le faire.",
        subtitle: "Évitez la queue dans les clubs les plus branchés de Berlin. Nos serveurs vérifiés gardent votre place pendant que vous arrivez frais et prêt à faire la fête.",
        bookNow: "Réserver Maintenant",
        becomeWaiter: "Devenir Serveur",
        watchDemo: "Voir la Démo"
      },
      howItWorks: {
        title: "Comment ça marche",
        subtitle: "Simple, sécurisé et sans stress",
        step1: {
          title: "Choisir club et heure",
          description: "Sélectionnez votre club berlinois préféré et l'heure d'arrivée"
        },
        step2: {
          title: "Payer en sécurité",
          description: "Paiement sécurisé via Stripe - facturé uniquement lors de la confirmation"
        },
        step3: {
          title: "Nous attendons - vous arrivez frais",
          description: "Nos serveurs vérifiés gardent votre place, vous arrivez juste à temps"
        }
      },
      pricing: {
        title: "Prix Transparents",
        subtitle: "Payez seulement pour le temps dont vous avez besoin",
        weekdays: "Lundi - Jeudi",
        weekends: "Vendredi - Dimanche",
        perMinutes: "par 30 minutes"
      },
      waitlist: {
        title: "Rejoindre la Liste d'Attente",
        subtitle: "Soyez le premier à savoir quand nous lançons dans vos clubs préférés",
        emailPlaceholder: "Entrez votre email",
        citySelect: "Sélectionner le club préféré",
        joinButton: "Rejoindre la Liste",
        successMessage: "Merci de nous avoir rejoint ! Nous vous tiendrons informé."
      },
      footer: {
        slogan: "Évitez la queue. Arrivez frais.",
        legal: "Légal",
        terms: "Conditions d'utilisation",
        privacy: "Politique de confidentialité",
        imprint: "Mentions légales",
        contact: "Contact",
        support: "Support",
        help: "Centre d'aide",
        about: "À propos"
      }
    }
  },
  es: {
    translation: {
      nav: {
        home: "Inicio",
        client: "Reservar Ahora",
        waiter: "Ser Camarero",
        admin: "Admin",
        language: "Idioma"
      },
      hero: {
        title: "No hagas cola. Deja que alguien más lo haga.",
        subtitle: "Sáltate la cola en los clubes más populares de Berlín. Nuestros camareros verificados guardan tu lugar mientras llegas fresco y listo para la fiesta.",
        bookNow: "Reservar Ahora",
        becomeWaiter: "Ser Camarero",
        watchDemo: "Ver Demo"
      },
      howItWorks: {
        title: "Cómo funciona",
        subtitle: "Simple, seguro y sin estrés",
        step1: {
          title: "Elegir club y hora",
          description: "Selecciona tu club berlinés preferido y hora de llegada"
        },
        step2: {
          title: "Pagar de forma segura",
          description: "Pago seguro vía Stripe - solo se cobra al confirmar"
        },
        step3: {
          title: "Nosotros esperamos - tú llegas fresco",
          description: "Nuestros camareros verificados guardan tu lugar, tú apareces justo a tiempo"
        }
      },
      pricing: {
        title: "Precios Transparentes",
        subtitle: "Paga solo por el tiempo que necesitas",
        weekdays: "Lunes - Jueves",
        weekends: "Viernes - Domingo",
        perMinutes: "por 30 minutos"
      },
      waitlist: {
        title: "Unirse a la Lista de Espera",
        subtitle: "Sé el primero en saber cuándo lanzamos en tus clubs favoritos",
        emailPlaceholder: "Ingresa tu email",
        citySelect: "Seleccionar club preferido",
        joinButton: "Unirse a la Lista",
        successMessage: "¡Gracias por unirte! Te mantendremos informado."
      },
      footer: {
        slogan: "Sáltate la cola. Llega fresco.",
        legal: "Legal",
        terms: "Términos de Servicio",
        privacy: "Política de Privacidad",
        imprint: "Aviso Legal",
        contact: "Contacto",
        support: "Soporte",
        help: "Centro de Ayuda",
        about: "Acerca de"
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: "الرئيسية",
        client: "احجز الآن",
        waiter: "كن نادل",
        admin: "المدير",
        language: "اللغة"
      },
      hero: {
        title: "لا تقف في الطابور. دع شخصاً آخر يفعل ذلك.",
        subtitle: "تخطى الطابور في أشهر النوادي الليلية في برلين. النوادل المعتمدون لدينا يحجزون مكانك بينما تصل منتعشاً وجاهزاً للحفلة.",
        bookNow: "احجز الآن",
        becomeWaiter: "كن نادل",
        watchDemo: "شاهد العرض"
      },
      howItWorks: {
        title: "كيف يعمل",
        subtitle: "بسيط وآمن وخالي من التوتر",
        step1: {
          title: "اختر النادي والوقت",
          description: "اختر نادي برلين المفضل لديك ووقت الوصول"
        },
        step2: {
          title: "ادفع بأمان",
          description: "دفع آمن عبر Stripe - يتم الخصم فقط عند التأكيد"
        },
        step3: {
          title: "نحن ننتظر - أنت تصل منتعشاً",
          description: "النوادل المعتمدون لدينا يحجزون مكانك، وأنت تظهر في الوقت المناسب"
        }
      },
      pricing: {
        title: "أسعار شفافة",
        subtitle: "ادفع فقط للوقت الذي تحتاجه",
        weekdays: "الاثنين - الخميس",
        weekends: "الجمعة - الأحد",
        perMinutes: "لكل 30 دقيقة"
      },
      waitlist: {
        title: "انضم إلى قائمة الانتظار",
        subtitle: "كن أول من يعرف متى ننطلق في النوادي المفضلة لديك",
        emailPlaceholder: "أدخل بريدك الإلكتروني",
        citySelect: "اختر النادي المفضل",
        joinButton: "انضم إلى القائمة",
        successMessage: "شكراً لانضمامك! سنبقيك على اطلاع."
      },
      footer: {
        slogan: "تخطى الطابور. وصل منتعشاً.",
        legal: "قانوني",
        terms: "شروط الخدمة",
        privacy: "سياسة الخصوصية",
        imprint: "بيان قانوني",
        contact: "اتصل بنا",
        support: "الدعم",
        help: "مركز المساعدة",
        about: "حولنا"
      }
    }
  },
  tr: {
    translation: {
      nav: {
        home: "Ana Sayfa",
        client: "Şimdi Rezerve Et",
        waiter: "Garson Ol",
        admin: "Yönetici",
        language: "Dil"
      },
      hero: {
        title: "Kuyrukta bekleme. Başkası senin için beklesin.",
        subtitle: "Berlin'in en popüler gece kulüplerindeki kuyruğu atla. Doğrulanmış garsonlarımız yerini tutuyor, sen taze ve parti için hazır geliyorsun.",
        bookNow: "Şimdi Rezerve Et",
        becomeWaiter: "Garson Ol",
        watchDemo: "Demo İzle"
      },
      howItWorks: {
        title: "Nasıl çalışır",
        subtitle: "Basit, güvenli ve stressiz",
        step1: {
          title: "Kulüp ve zamanı seç",
          description: "Tercih ettiğin Berlin kulübünü ve varış zamanını seç"
        },
        step2: {
          title: "Güvenle öde",
          description: "Stripe ile güvenli ödeme - sadece onaylandığında ücretlendirilir"
        },
        step3: {
          title: "Biz bekleriz - sen taze gelirsin",
          description: "Doğrulanmış garsonlarımız yerini tutuyor, sen tam zamanında geliyorsun"
        }
      },
      pricing: {
        title: "Şeffaf Fiyatlandırma",
        subtitle: "Sadece ihtiyacın olan süre için öde",
        weekdays: "Pazartesi - Perşembe",
        weekends: "Cuma - Pazar",
        perMinutes: "30 dakika başına"
      },
      waitlist: {
        title: "Bekleme Listesine Katıl",
        subtitle: "Favori kulüplerinizde ne zaman başlayacağımızı ilk öğrenen siz olun",
        emailPlaceholder: "E-postanızı girin",
        citySelect: "Tercih edilen kulübü seç",
        joinButton: "Listeye Katıl",
        successMessage: "Katıldığınız için teşekkürler! Sizi bilgilendireceğiz."
      },
      footer: {
        slogan: "Kuyruğu atla. Taze gel.",
        legal: "Yasal",
        terms: "Hizmet Şartları",
        privacy: "Gizlilik Politikası",
        imprint: "Yasal Bilgiler",
        contact: "İletişim",
        support: "Destek",
        help: "Yardım Merkezi",
        about: "Hakkımızda"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;
