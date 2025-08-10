// Medical TLV Configuration & API Settings
// Version: 2.0.0 - Enhanced with API configurations

const siteSettings = {
    // === פרטי המרפאה ===
    clinicName: 'Medical TLV',
    phoneNumber: '055-9909070',
    whatsappNumber: '972559909070',
    email: 'medicaltlv770@gmail.com',
    address: 'רחוב מנחם בגין 144, תל אביב',
    
    // === הגדרות API ושליחות ===
    api: {
        // Google Sheets Integration
        googleSheets: {
            scriptUrl: 'https://script.google.com/macros/s/AKfycbxGN7rGOFNlAPQe85rVtH1D8YJfVZC_3Zl-7qA/exec',
            spreadsheetId: '1yTzBVYBpCyxBoS1SOpUdMXmni7rVlI-jPjyfUlioxk',
            enabled: true
        },

        // Database API - new fallback system
        database: {
            endpoints: {
                contact: '/api/contact-form.php',
                appointment: '/api/appointment-form.php'
            },
            fallback: true, // Enable fallback to other methods if database fails
            backupEndpoint: '/api/improved-db.php'
        },

        // Email Services
        email: {
            // Primary clinic email
            clinicEmail: 'medicaltlv770@gmail.com',
            
            // Formspree (לשליחת אימיילים אמיתיים)
            formspree: {
                endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
                enabled: false // יש להגדיר ב-formspree.io
            },
            
            // EmailJS (לשליחת אימיילים אמיתיים)
            emailjs: {
                serviceId: 'service_email', // יש לעדכן עם Service ID האמיתי
                templateId: 'template_email', // יש לעדכן עם Template ID האמיתי
                publicKey: 'cJ0lvwGpKuTWUGlKW',
                privateKey: 'p-5Ga8b3OkgPeNP4AdtL2', // לשימוש פנימי בלבד
                enabled: true // מופעל עם המפתחות החדשים
            }
        },

        // WhatsApp Integration
        whatsapp: {
            businessNumber: '972559909070',
            enabled: true
        }
    },

    // === צוות המרפאה ===
    team: {
        mainDoctor: {
            name: 'ד"ר יבגני',
            title: 'מנהל המרפאה ורופא שיניים בכיר',
            specialties: [
                'השתלות שיניים מתקדמות',
                'כירורגיה אסתטית של הפה',
                'פרוטזות מתקדמות',
                'יישור שיניים למבוגרים'
            ],
            experience: '15+ שנות ניסיון',
            languages: ['עברית', 'רוסית', 'אנגלית'],
            phone: '0507773443',
            email: 'dr.yevgeny@medicaltlv.com'
        }
    },
    
    // Business Hours
    businessHours: {
        sunday: { open: '08:00', close: '19:00', closed: false },
        monday: { open: '08:00', close: '19:00', closed: false },
        tuesday: { open: '08:00', close: '19:00', closed: false },
        wednesday: { open: '08:00', close: '19:00', closed: false },
        thursday: { open: '08:00', close: '19:00', closed: false },
        friday: { open: '08:00', close: '14:00', closed: false },
        saturday: { open: '', close: '', closed: true }
    },
    
    // Services (prices removed - consultation based)
    services: {
        implants: {
            name: 'השתלות שיניים',
            description: 'השתלות שיניים מתקדמות עם טכנולוגיה דיגיטלית',
            icon: '🦷',
            category: 'surgical'
        },
        whitening: {
            name: 'הלבנת שיניים',
            description: 'הלבנה מקצועית עם תוצאות מיידיות',
            icon: '✨',
            category: 'cosmetic'
        },
        orthodontics: {
            name: 'יישור שיניים',
            description: 'יישור שיניים עם טכנולוגיה שקופה',
            icon: '🎯',
            category: 'orthodontic'
        },
        crowns: {
            name: 'כתרים ועטרות',
            description: 'כתרים וגשרים באיכות גבוהה',
            icon: '👑',
            category: 'restorative'
        },
        cleaning: {
            name: 'ניקוי שיניים',
            description: 'ניקוי יסודי והסרת אבנית',
            icon: '🧼',
            category: 'preventive'
        },
        rootCanal: {
            name: 'טיפול שורש',
            description: 'טיפול שורש מתקדם ללא כאב',
            icon: '🔧',
            category: 'endodontic'
        }
    },

    // Team Members
    team: [
        {
            name: 'ד"ר יבגני',
            specialty: 'מנהל המרפאה ומומחה לרפואת שיניים',
            experience: '20 שנות ניסיון',
            image: 'images/dr-yevgeny.jpg',
            qualifications: ['DMD', 'מומחה לרפואת שיניים', 'מומחה להשתלות ואסתטיקה']
        }
    ],

    // Languages Configuration
    languages: {
        he: {
            code: 'he',
            name: 'עברית',
            flag: '🇮🇱',
            dir: 'rtl'
        },
        en: {
            code: 'en',
            name: 'English',
            flag: '🇺🇸',
            dir: 'ltr'
        },
        ru: {
            code: 'ru',
            name: 'Русский',
            flag: '🇷🇺',
            dir: 'ltr'
        },
        ar: {
            code: 'ar',
            name: 'العربية',
            flag: '🇸🇦',
            dir: 'rtl'
        }
    },
    
    // User Credentials (Demo only - in production use secure authentication)
    userCredentials: {
        admin: {
            username: 'admin',
            password: 'medicaltlv2024',
            role: 'admin',
            permissions: ['read', 'write', 'delete', 'admin']
        },
        user: {
            username: 'user',
            password: 'user123',
            role: 'user',
            permissions: ['read']
        }
    }
};

// Comprehensive Translation System
const translations = {
    he: {
        // Navigation
        'home': 'בית',
        'services': 'שירותים',
        'our-team': 'הצוות שלנו',
        'gallery': 'גלריה',
        'contact': 'צור קשר',
        'appointment': 'קביעת תור',
        
        // Hero Section
        'hero-subtitle': 'מרפאת שיניים יוקרתית בתל אביב עם טכנולוגיה מתקדמת ושירות מעולה',
        'smart-chat': 'צ\'אט חכם',
        'whatsapp': 'וואטסאפ',
        'quick-consultation': 'ייעוץ מהיר',
        
        // Services
        'dental-implants': 'השתלות שיניים',
        'teeth-whitening': 'הלבנת שיניים',
        'orthodontics': 'יישור שיניים',
        'crowns-bridges': 'כתרים וגשרים',
        'schedule-consultation': 'קבע יעוץ',
        
        // Team Section
        'team-subtitle': 'רופא שיניים מומחה עם שנות ניסיון רבות וטכנולוגיה מתקדמת',
        
        // Footer
        'quick-links': 'קישורים מהירים',
        'follow-us': 'עקבו אחרינו',
        'opening-hours': 'שעות פתיחה',
        'sunday-thursday': 'ראשון-חמישי',
        'friday': 'שישי',
        'saturday': 'שבת',
        'closed': 'סגור',
        'address': 'כתובת',
        'phone': 'טלפון',
        'email': 'אימייל'
    },
    
    en: {
        // Navigation
        'home': 'Home',
        'services': 'Services',
        'our-team': 'Our Team',
        'gallery': 'Gallery',
        'contact': 'Contact',
        'appointment': 'Book Appointment',
        
        // Hero Section
        'hero-subtitle': 'Premium dental clinic in Tel Aviv with advanced technology and excellent service',
        'smart-chat': 'Smart Chat',
        'whatsapp': 'WhatsApp',
        'quick-consultation': 'Quick Consultation',
        
        // Services
        'dental-implants': 'Dental Implants',
        'teeth-whitening': 'Teeth Whitening',
        'orthodontics': 'Orthodontics',
        'crowns-bridges': 'Crowns & Bridges',
        'schedule-consultation': 'Schedule Consultation',
        
        // Team Section
        'team-subtitle': 'Professional dentist with many years of experience',
        
        // Footer
        'quick-links': 'Quick Links',
        'follow-us': 'Follow Us',
        'opening-hours': 'Opening Hours',
        'sunday-thursday': 'Sunday-Thursday',
        'friday': 'Friday',
        'saturday': 'Saturday',
        'closed': 'Closed',
        'address': 'Address',
        'phone': 'Phone',
        'email': 'Email'
    },
    
    ru: {
        // Navigation
        'home': 'Главная',
        'services': 'Услуги',
        'our-team': 'Наша Команда',
        'gallery': 'Галерея',
        'contact': 'Контакты',
        'appointment': 'Записаться',
        
        // Hero Section
        'hero-subtitle': 'Премиум стоматологическая клиника в Тель-Авиве с передовыми технологиями и отличным сервисом',
        'smart-chat': 'Умный Чат',
        'whatsapp': 'WhatsApp',
        'quick-consultation': 'Быстрая Консультация',
        
        // Services
        'dental-implants': 'Имплантация Зубов',
        'teeth-whitening': 'Отбеливание Зубов',
        'orthodontics': 'Ортодонтия',
        'crowns-bridges': 'Коронки и Мосты',
        'schedule-consultation': 'Записаться на Консультацию',
        
        // Team Section
        'team-subtitle': 'Профессиональный стоматолог с многолетним опытом',
        
        // Footer
        'quick-links': 'Быстрые Ссылки',
        'follow-us': 'Следите за Нами',
        'opening-hours': 'Часы Работы',
        'sunday-thursday': 'Воскресенье-Четверг',
        'friday': 'Пятница',
        'saturday': 'Суббота',
        'closed': 'Закрыто',
        'address': 'Адрес',
        'phone': 'Телефон',
        'email': 'Электронная Почта'
    },
    
    ar: {
        // Navigation
        'home': 'الرئيسية',
        'services': 'الخدمات',
        'our-team': 'فريقنا',
        'gallery': 'المعرض',
        'contact': 'اتصل بنا',
        'appointment': 'حجز موعد',
        
        // Hero Section
        'hero-subtitle': 'عيادة أسنان فاخرة في تل أبيب مع تكنولوجيا متقدمة وخدمة ممتازة',
        'smart-chat': 'دردشة ذكية',
        'whatsapp': 'واتساب',
        'quick-consultation': 'استشارة سريعة',
        
        // Services
        'dental-implants': 'زراعة الأسنان',
        'teeth-whitening': 'تبييض الأسنان',
        'orthodontics': 'تقويم الأسنان',
        'crowns-bridges': 'التيجان والجسور',
        'schedule-consultation': 'حدد موعد استشارة',
        
        // Team Section
        'team-subtitle': 'طبيب أسنان محترف مع سنوات عديدة من الخبرة',
        
        // Footer
        'quick-links': 'روابط سريعة',
        'follow-us': 'تابعونا',
        'opening-hours': 'ساعات العمل',
        'sunday-thursday': 'الأحد-الخميس',
        'friday': 'الجمعة',
        'saturday': 'السبت',
        'closed': 'مغلق',
        'address': 'العنوان',
        'phone': 'الهاتف',
        'email': 'البريد الإلكتروني'
    }
};

// Theme Configuration
const themeConfig = {
    colors: {
        primary: {
            light: '#60a5fa',
            main: '#3b82f6',
            dark: '#1d4ed8'
        },
        secondary: {
            light: '#a78bfa',
            main: '#8b5cf6',
            dark: '#7c3aed'
        },
        accent: {
            light: '#fbbf24',
            main: '#f59e0b',
            dark: '#d97706'
        }
    },
    animations: {
        duration: {
            fast: '200ms',
            normal: '300ms',
            slow: '500ms'
        },
        easing: {
            smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
            bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
        }
    }
};

// Expose to global window object for access from other modules
window.translations = translations;
window.siteSettings = siteSettings;
window.themeConfig = themeConfig;
