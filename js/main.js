// Medical TLV Main JavaScript - Enhanced Version (Without Payment Calculator)
// Author: Medical TLV Development Team
// Version: 2.0.0 - Consultation Focused

// Global App State
const MedicalTLVApp = {
    currentUser: null,
    currentLanguage: 'he',
    darkMode: false,
    isAdmin: false,
    deviceInfo: {},
    settings: {},
    
    // Initialize app
    init() {
        console.log('🦷 Medical TLV App Initializing...');
        this.detectDevice();
        this.loadSettings();
        this.initSessionTracking();
        this.setupEventListeners();
        this.initializeComponents();
        this.startAnimations();
        this.hideLoadingScreen();
        
        // Initialize EmailJS for real email sending
        setTimeout(() => {
            initializeEmailJS();
        }, 1000);
        
        // Apply current language on startup - ensure translations are loaded
        setTimeout(() => {
            // Ensure translations are available globally
            if (typeof translations !== 'undefined') {
                window.translations = translations;
                console.log('✅ Translations exposed globally');
            }
            
            // Apply language with debugging
            console.log('🌐 Applying initial language:', this.currentLanguage);
            this.updatePageTranslations(this.currentLanguage);
            
            // Additional verification
            setTimeout(() => {
                const elementsWithTranslate = document.querySelectorAll('[data-translate]');
                console.log(`🔍 Found ${elementsWithTranslate.length} elements with data-translate`);
                
                if (elementsWithTranslate.length === 0) {
                    console.warn('⚠️ No translatable elements found! Check HTML structure.');
                }
            }, 200);
        }, 100);
        
        console.log('✅ Medical TLV App Ready!');
    },
    
    // Device Detection
    detectDevice() {
        const ua = navigator.userAgent;
        this.deviceInfo = {
            isMobile: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua),
            isTablet: /iPad|Android(?=.*Tablet)|Windows.*Touch/i.test(ua),
            isDesktop: !/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua),
            hasTouch: 'ontouchstart' in window,
            screenWidth: window.innerWidth,
            screenHeight: window.innerHeight,
            orientation: window.innerWidth > window.innerHeight ? 'landscape' : 'portrait'
        };
        
        // Apply device-specific styles
        document.body.classList.add(
            this.deviceInfo.isMobile ? 'device-mobile' : 
            this.deviceInfo.isTablet ? 'device-tablet' : 'device-desktop'
        );
        
        console.log('📱 Device detected:', this.deviceInfo);
    },
    
    // Load settings from localStorage
    loadSettings() {
        const saved = localStorage.getItem('medicaltlv_settings');
        this.settings = saved ? JSON.parse(saved) : {
            clinicName: 'Medical TLV',
            phoneNumber: '0507773443',
            whatsappNumber: '972507773443',
            email: 'medicaltlv770@gmail.com',
            address: 'רחוב הרצל 123, תל אביב',
            language: 'he',
            darkMode: false,
            animations: true,
            notifications: true,
            // הגדרות שליחת אימייל
            emailService: 'formspree', // או 'emailjs' או 'google'
            formspreeId: 'YOUR_FORMSPREE_ID', // יש להחליף
            emailjsServiceId: 'YOUR_EMAILJS_SERVICE_ID',
            emailjsTemplateId: 'YOUR_EMAILJS_TEMPLATE_ID',
            emailjsPublicKey: 'YOUR_EMAILJS_PUBLIC_KEY'
        };
        
        // Apply settings
        this.currentLanguage = this.settings.language;
        this.darkMode = this.settings.darkMode;
        
        if (this.darkMode) {
            document.documentElement.classList.add('dark');
        }
    },
    
    // Save settings to localStorage
    saveSettings() {
        localStorage.setItem('medicaltlv_settings', JSON.stringify(this.settings));
    },
    
    // Setup event listeners
    setupEventListeners() {
        // Navigation
        this.setupNavigation();
        
        // Forms
        this.setupForms();
        
        // Modals
        this.setupModals();
        
        // Dark mode toggle
        document.getElementById('darkModeToggle')?.addEventListener('click', () => {
            this.toggleDarkMode();
        });
        
        // Language selector
        this.setupLanguageSelector();
        
        // Mobile menu
        this.setupMobileMenu();
        
        // Scroll events
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
        
        // Resize events
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    },
    
    // Setup navigation
    setupNavigation() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    },
    
    // Setup forms
    setupForms() {
        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactForm(e.target);
            });
        }
        
        // Appointment form
        const appointmentForm = document.getElementById('appointmentForm');
        if (appointmentForm) {
            appointmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAppointmentFormEnhanced(e.target);
            });
        }
    },
    
    // Handle contact form submission
    async handleContactForm(form) {
        const formData = new FormData(form);
        
        // Convert treatment value to Hebrew name for contact form too
        const treatmentNames = {
            'implants': 'השתלות שיניים',
            'whitening': 'הלבנת שיניים',
            'orthodontics': 'יישור שיניים',
            'crowns': 'כתרים ועטרות',
            'root-canal': 'טיפולי שורש',
            'cleaning': 'ניקוי שיניים',
            'consultation': 'ייעוץ ראשוני'
        };
        
        const treatmentValue = formData.get('treatment');
        const treatmentName = treatmentNames[treatmentValue] || treatmentValue;
        
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            treatment: treatmentName,  // Use Hebrew name
            message: formData.get('message')
        };
        
        console.log('📋 Contact form data:', data);
        
        // Validate form
        if (!data.name || !data.phone) {
            this.showNotification('אנא מלא את השדות הנדרשים', 'error');
            return;
        }
        
        // Show processing notification
        this.showNotification('שולח נתונים...', 'info');
        
        // Send to Google Sheets first
        console.log('📊 Sending contact form to Google Sheets...');
        const sheetsSuccess = await this.sendToGoogleSheets(data);
        
        // Send to WhatsApp
        this.sendToWhatsApp(data);
        
        // Send email automatically
        setTimeout(() => {
            this.sendEmailRequest(data);
        }, 1000);
        
        // Show success message
        const successMsg = sheetsSuccess 
            ? 'ההודעה נשלחה ונשמרה במערכת! נחזור אליך בהקדם'
            : 'ההודעה נשלחה! נחזור אליך בהקדם';
            
        this.showNotification(successMsg, 'success');
        form.reset();
    },
    
    // Handle appointment form submission
    handleAppointmentForm(form) {
        console.log('📝 Processing appointment form...');
        
        const formData = new FormData(form);
        
        // Check if email sending is requested
        const sendEmail = formData.get('sendEmail') === 'on';
        console.log('📧 Send email requested:', sendEmail);
        
        // Get calendar selection if available
        let selectedDate = formData.get('date');
        let selectedTime = document.querySelector('.time-slot.selected')?.textContent;
        
        // Try to get data from calendar component if available
        if (window.MedicalTLVCalendar) {
            if (window.MedicalTLVCalendar.selectedDate) {
                selectedDate = window.MedicalTLVCalendar.selectedDate;
            }
            if (window.MedicalTLVCalendar.selectedTime) {
                selectedTime = window.MedicalTLVCalendar.selectedTime;
            }
        }
        
        // Convert treatment value to Hebrew name
        const treatmentNames = {
            'implants': 'השתלות שיניים',
            'whitening': 'הלבנת שיניים',
            'orthodontics': 'יישור שיניים',
            'crowns': 'כתרים ועטרות',
            'root-canal': 'טיפולי שורש',
            'cleaning': 'ניקוי שיניים',
            'consultation': 'ייעוץ ראשוני'
        };
        
        const treatmentValue = formData.get('treatment');
        const treatmentName = treatmentNames[treatmentValue] || treatmentValue;
        
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            treatment: treatmentName,
            date: selectedDate,
            time: selectedTime,
            notes: formData.get('notes')
        };
        
        console.log('📋 Form data collected:', data);
        
        // Validate form
        if (!data.name || !data.phone || !data.treatment) {
            console.warn('⚠️ Form validation failed - missing required fields');
            this.showNotification('אנא מלא את כל השדות הנדרשים', 'error');
            return;
        }
        
        console.log('✅ Form validation passed');
        
        // Send request based on user choice
        if (sendEmail) {
            this.sendToWhatsAppAndEmail(data);
        } else {
            this.sendAppointmentRequest(data);
            this.showNotification('בקשת התור נשלחה בהצלחה! נחזור אליך לאישור', 'success');
        }
        
        // Close modal and reset form
        this.closeModal('appointmentModal');
        form.reset();
        
        console.log('🎯 Appointment form processing complete');
    },
    
    // Send data to WhatsApp
    sendToWhatsApp(data) {
        let message = `🦷 *הודעה חדשה מהאתר Medical TLV*\n\n`;
        message += `👤 *שם:* ${data.name}\n`;
        message += `📱 *טלפון:* ${data.phone}\n`;
        
        if (data.email) message += `📧 *אימייל:* ${data.email}\n`;
        if (data.treatment) message += `🩺 *טיפול:* ${data.treatment}\n`;
        if (data.date) message += `📅 *תאריך:* ${data.date}\n`;
        if (data.time) message += `🕐 *שעה:* ${data.time}\n`;
        if (data.message) message += `💬 *הודעה:* ${data.message}\n`;
        if (data.notes) message += `📝 *הערות:* ${data.notes}\n`;
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${this.settings.whatsappNumber}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    },
    
    // Send appointment request
    sendAppointmentRequest(data) {
        console.log('🔄 Sending appointment request:', data);
        
        // Format date nicely if available
        let dateFormatted = 'לא צוין';
        if (data.date) {
            try {
                const date = new Date(data.date);
                if (!isNaN(date.getTime())) {
                    dateFormatted = date.toLocaleDateString('he-IL', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                }
            } catch (e) {
                dateFormatted = data.date;
            }
        }
        
        const message = `🦷 *בקשת תור חדשה - Medical TLV*\n\n` +
                       `👤 *שם:* ${data.name}\n` +
                       `📱 *טלפון:* ${data.phone}\n` +
                       `🩺 *טיפול:* ${data.treatment}\n` +
                       `📅 *תאריך מועדף:* ${dateFormatted}\n` +
                       `🕐 *שעה מועדפת:* ${data.time || 'לא צוינה'}\n` +
                       `📝 *הערות:* ${data.notes || 'אין'}\n\n` +
                       `⏰ *נשלח ב:* ${new Date().toLocaleString('he-IL')}`;
        
        console.log('📱 WhatsApp message:', message);
        console.log('📞 WhatsApp number:', this.settings.whatsappNumber);
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${this.settings.whatsappNumber}?text=${encodedMessage}`;
        
        console.log('🔗 WhatsApp URL:', whatsappUrl);
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
    },
    
    // Send to both WhatsApp and Email automatically
    async sendToWhatsAppAndEmail(data) {
        console.log('📧📱📊 שולח לווטסאפ, אימייל וגוגל שייטס:', data);
        
        let results = {
            whatsapp: false,
            email: false,
            sheets: false
        };
        
        try {
            // 1. Send to Google Sheets first
            console.log('📊 שולח לגוגל שייטס...');
            try {
                results.sheets = await this.sendToGoogleSheets(data);
                if (results.sheets) {
                    console.log('✅ נשלח לגוגל שייטס בהצלחה');
                } else {
                    console.log('⚠️ שליחה לגוגל שייטס נכשלה, נשמר מקומית');
                }
            } catch (error) {
                console.error('❌ שגיאה בשליחה לגוגל שייטס:', error);
            }
            
            // 2. Send to WhatsApp
            try {
                this.sendAppointmentRequest(data);
                results.whatsapp = true;
                console.log('✅ הודעת ווטסאפ נשלחה');
            } catch (error) {
                console.error('❌ שגיאה בשליחת ווטסאפ:', error);
            }
            
            // 3. Send email with enhanced method
            try {
                // Try real email first, fallback to mailto
                const emailSent = await this.sendRealEmail(data);
                results.email = emailSent;
                console.log(emailSent ? '✅ אימייל נשלח בהצלחה' : '📧 אימייל נשלח דרך לקוח מייל');
            } catch (error) {
                console.error('❌ שגיאה בשליחת אימייל:', error);
                // Fallback to mailto
                this.sendEmailRequest(data);
            }
            
            // Show comprehensive status
            this.showSendingStatus(results);
            
            // Return true if at least one method worked
            return results.whatsapp || results.email || results.sheets;
            
        } catch (error) {
            console.error('❌ שגיאה כללית בשליחה:', error);
            
            // Emergency fallback - at least try WhatsApp
            try {
                this.sendAppointmentRequest(data);
                results.whatsapp = true;
            } catch (fallbackError) {
                console.error('❌ גם הגיבוי של ווטסאפ נכשל:', fallbackError);
            }
            
            this.showSendingStatus(results);
            return results.whatsapp;
        }
    },
    
    // Show sending status to user
    showSendingStatus(results) {
        const messages = [];
        
        if (results.whatsapp) messages.push('✅ ווטסאפ');
        if (results.email) messages.push('✅ אימייל');
        if (results.sheets) messages.push('✅ מערכת ניהול');
        
        const failedMessages = [];
        if (!results.whatsapp) failedMessages.push('❌ ווטסאפ');
        if (!results.email) failedMessages.push('❌ אימייל');
        if (!results.sheets) failedMessages.push('❌ מערכת ניהול');
        
        if (messages.length > 0) {
            console.log(`📨 נשלח בהצלחה: ${messages.join(', ')}`);
        }
        
        if (failedMessages.length > 0) {
            console.warn(`⚠️ נכשל: ${failedMessages.join(', ')}`);
        }
        
        // Show user notification
        const successCount = messages.length;
        let userMessage = '';
        
        if (successCount === 3) {
            userMessage = 'הבקשה נשלחה בהצלחה לכל הערוצים! נחזור אליך בהקדם 🎉';
        } else if (successCount >= 1) {
            userMessage = `הבקשה נשלחה בהצלחה (${successCount}/3 ערוצים). נחזור אליך בהקדם 📱`;
        } else {
            userMessage = 'הבקשה נשמרה מקומית. אנא צרו קשר טלפונית: 03-1234567 📞';
        }
        
        // You can show this message to the user in a toast/alert
        console.log('👤 הודעה למשתמש:', userMessage);
    },
    
    // Send email request
    sendEmailRequest(data) {
        console.log('📧 Sending email request:', data);
        
        // Format date nicely if available
        let dateFormatted = 'לא צוין';
        if (data.date) {
            try {
                const date = new Date(data.date);
                if (!isNaN(date.getTime())) {
                    dateFormatted = date.toLocaleDateString('he-IL', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                }
            } catch (e) {
                dateFormatted = data.date;
            }
        }
        
        // Email content
        const subject = encodeURIComponent('בקשת תור חדשה - Medical TLV');
        const body = encodeURIComponent(
            `שלום,\n\n` +
            `התקבלה בקשת תור חדשה באתר Medical TLV:\n\n` +
            `פרטי המטופל:\n` +
            `שם: ${data.name}\n` +
            `טלפון: ${data.phone}\n` +
            `טיפול מבוקש: ${data.treatment}\n` +
            `תאריך מועדף: ${dateFormatted}\n` +
            `שעה מועדפת: ${data.time || 'לא צוינה'}\n` +
            `הערות: ${data.notes || 'אין'}\n\n` +
            `נשלח ב: ${new Date().toLocaleString('he-IL')}\n\n` +
            `אנא צרו קשר עם המטופל בהקדם.\n\n` +
            `בברכה,\n` +
            `מערכת Medical TLV`
        );
        
        // Create mailto link - don't use window.open to avoid blocking
        const mailtoLink = `mailto:${this.settings.email}?subject=${subject}&body=${body}`;
        
        console.log('📧 Email link created:', mailtoLink);
        
        // Create a temporary link and click it instead of window.open
        const link = document.createElement('a');
        link.href = mailtoLink;
        link.style.display = 'none';
        document.body.appendChild(link);
        
        // Use setTimeout to avoid blocking
        setTimeout(() => {
            try {
                link.click();
                console.log('✅ Email client opened successfully');
            } catch (error) {
                console.error('❌ Error opening email client:', error);
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(mailtoLink).then(() => {
                    console.log('📋 Email link copied to clipboard');
                });
            }
            document.body.removeChild(link);
        }, 100);
    },
    
    // Enhanced appointment form handler with email option
    handleAppointmentFormWithEmail(form) {
        console.log('📝 Processing appointment form with email option...');
        
        const formData = new FormData(form);
        
        // Get calendar selection if available
        let selectedDate = formData.get('date');
        let selectedTime = document.querySelector('.time-slot.selected')?.textContent;
        
        // Try to get data from calendar component if available
        if (window.MedicalTLVCalendar) {
            if (window.MedicalTLVCalendar.selectedDate) {
                selectedDate = window.MedicalTLVCalendar.selectedDate;
            }
            if (window.MedicalTLVCalendar.selectedTime) {
                selectedTime = window.MedicalTLVCalendar.selectedTime;
            }
        }
        
        // Convert treatment value to Hebrew name
        const treatmentNames = {
            'implants': 'השתלות שיניים',
            'whitening': 'הלבנת שיניים',
            'orthodontics': 'יישור שיניים',
            'crowns': 'כתרים ועטרות',
            'root-canal': 'טיפולי שורש',
            'cleaning': 'ניקוי שיניים',
            'consultation': 'ייעוץ ראשוני'
        };
        
        const treatmentValue = formData.get('treatment');
        const treatmentName = treatmentNames[treatmentValue] || treatmentValue;
        
        const data = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            treatment: treatmentName,
            date: selectedDate,
            time: selectedTime,
            notes: formData.get('notes')
        };
        
        console.log('📋 Form data collected:', data);
        
        // Validate form
        if (!data.name || !data.phone || !data.treatment) {
            console.warn('⚠️ Form validation failed - missing required fields');
            this.showNotification('אנא מלא את כל השדות הנדרשים', 'error');
            return;
        }
        
        console.log('✅ Form validation passed');
        
        // Send to both WhatsApp and Email
        this.sendToWhatsAppAndEmail(data);
        
        // Close modal and reset form
        this.closeModal('appointmentModal');
        form.reset();
        
        console.log('🎯 Appointment form processing complete');
    },
    
    // Request consultation via WhatsApp
    requestConsultation() {
        const message = `🦷 *בקשת ייעוץ אישי - Medical TLV*\n\n` +
                       `שלום! אני מתעניין בטיפול שיניים ומחפש ייעוץ מקצועי.\n\n` +
                       `🎯 *מה שחשוב לי:*\n` +
                       `• הסבר מפורט על הטיפולים\n` +
                       `• תכנית טיפול מותאמת אישית\n` +
                       `• הצעת מחיר מדויקת\n` +
                       `• אפשרויות תשלום נוחות\n\n` +
                       `📞 מתי נוח לכם לקרוא לי לייעוץ?`;
        
        this.sendWhatsAppMessage(message);
        this.showNotification('בקשה נשלחה! נתקשר תוך 30 דקות', 'success');
    },
    
    // Send WhatsApp message helper
    sendWhatsAppMessage(message) {
        const whatsappUrl = `https://wa.me/${this.settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    },
    
    // Setup mobile menu
    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                const isOpen = mobileMenu.style.maxHeight !== '0px' && mobileMenu.style.maxHeight !== '';
                mobileMenu.style.maxHeight = isOpen ? '0' : mobileMenu.scrollHeight + 'px';
                
                // Update icon
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = isOpen ? 'fas fa-bars text-2xl' : 'fas fa-times text-2xl';
            });
        }
    },
    
    // Setup language selector
    setupLanguageSelector() {
        console.log('🌐 Setting up language selector...');
        
        const langToggle = document.getElementById('langToggle');
        const langMenu = document.getElementById('langMenu');
        const langOptions = document.querySelectorAll('.lang-option');
        
        if (langToggle && langMenu) {
            langToggle.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('🔧 Language menu toggle clicked');
                langMenu.classList.toggle('active');
            });
            
            // Close when clicking outside
            document.addEventListener('click', (e) => {
                if (!langToggle.contains(e.target) && !langMenu.contains(e.target)) {
                    langMenu.classList.remove('active');
                }
            });
            
            console.log('✅ Language toggle events set up');
        } else {
            console.warn('⚠️ Language toggle elements not found');
        }
        
        langOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = option.dataset.lang;
                console.log(`🔄 Language option clicked: ${lang}`);
                this.changeLanguage(lang);
                langMenu.classList.remove('active');
            });
        });
        
        console.log(`✅ Set up ${langOptions.length} language options`);
    },
    
    // Change language
    changeLanguage(lang) {
        console.log(`🌐 Changing language from ${this.currentLanguage} to ${lang}`);
        
        // Validate language
        if (!lang || !['he', 'en', 'ru', 'ar'].includes(lang)) {
            console.warn('⚠️ Invalid language provided:', lang);
            return;
        }
        
        this.currentLanguage = lang;
        this.settings.language = lang;
        this.saveSettings();
        
        // Update UI
        const langFlags = {
            'he': '🇮🇱 עברית',
            'en': '🇺🇸 English', 
            'ru': '🇷🇺 Русский',
            'ar': '🇸🇦 العربية'
        };
        
        const currentLangEl = document.getElementById('currentLang');
        if (currentLangEl) {
            currentLangEl.textContent = langFlags[lang];
            console.log(`📱 Updated language selector to: ${langFlags[lang]}`);
        }
        
        // Update text direction and language attribute
        const isRTL = (lang === 'ar' || lang === 'he');
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        
        // Add body class for language-specific styling
        document.body.className = document.body.className.replace(/lang-\w+/g, '') + ` lang-${lang}`;
        
        console.log(`📝 Set text direction to: ${isRTL ? 'RTL' : 'LTR'} and language to: ${lang}`);
        
        // Update page content with translations - ensure proper translation
        console.log('🔄 Starting page translation update...');
        this.updatePageTranslations(lang);
        
        // Force UI refresh after translation
        setTimeout(() => {
            this.forceUIRefresh();
            console.log('🎯 Language change complete!');
        }, 100);
        
        // Show success notification in the new language
        const successMessages = {
            'he': 'שפה שונתה בהצלחה!',
            'en': 'Language changed successfully!',
            'ru': 'Язык успешно изменен!',
            'ar': 'تم تغيير اللغة بنجاح!'
        };
        
        // Delay notification to show in new language
        setTimeout(() => {
            this.showNotification(successMessages[lang] || successMessages.he, 'success');
        }, 200);
    },
    
    // Update page translations
    updatePageTranslations(lang) {
        console.log('🌐 Updating translations to:', lang);
        
        // Ensure translations are available globally
        let translationsSource = window.translations || translations;
        
        // Debug: Check if translations object exists
        console.log('🔍 window.translations exists:', !!window.translations);
        console.log('🔍 translations object exists:', !!translations);
        console.log('🔍 Using source:', translationsSource ? 'found' : 'none');
        
        if (!translationsSource) {
            console.error('❌ No translations source available');
            // Try to reload translations from config
            if (typeof translations !== 'undefined') {
                translationsSource = translations;
                window.translations = translations;
                console.log('✅ Reloaded translations from config');
            } else {
                console.error('❌ Translations not available anywhere');
                return;
            }
        }
        
        if (!translationsSource[lang]) {
            console.warn('❌ Translations not found for language:', lang);
            console.log('🔍 Available translation languages:', translationsSource ? Object.keys(translationsSource) : 'none');
            return;
        }
        
        const langTranslations = translationsSource[lang];
        console.log('📝 Available translations count:', Object.keys(langTranslations).length);
        console.log('🔍 Sample translations:', Object.keys(langTranslations).slice(0, 5));
        
        let translatedCount = 0;
        let notFoundCount = 0;
        
        // Update all elements with data-translate attribute
        const elementsToTranslate = document.querySelectorAll('[data-translate]');
        console.log(`🎯 Found ${elementsToTranslate.length} elements to translate`);
        
        elementsToTranslate.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (langTranslations[key]) {
                // Handle different element types properly
                if (element.tagName === 'INPUT' && element.type === 'submit') {
                    element.value = langTranslations[key];
                } else if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                    element.placeholder = langTranslations[key];
                } else if (element.tagName === 'TEXTAREA' && element.hasAttribute('placeholder')) {
                    element.placeholder = langTranslations[key];
                } else {
                    element.textContent = langTranslations[key];
                }
                translatedCount++;
                console.log(`✅ Translated "${key}" to: ${langTranslations[key]}`);
            } else {
                notFoundCount++;
                console.warn(`⚠️ Missing translation for key: ${key}`);
            }
        });
        
        console.log(`📊 Translation summary: ${translatedCount} translated, ${notFoundCount} missing`);
        
        // Update page title
        if (langTranslations['page-title']) {
            document.title = langTranslations['page-title'];
            console.log(`📄 Updated page title to: ${langTranslations['page-title']}`);
        }
        
        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && langTranslations['meta-description']) {
            metaDescription.setAttribute('content', langTranslations['meta-description']);
            console.log(`📄 Updated meta description`);
        }
        
        // Update dynamic content after translation
        this.updateDynamicContent();
        
        console.log('🎯 Translation update complete!');
    },
    
    // Force UI refresh for better language switching
    forceUIRefresh() {
        // Trigger a small layout reflow to force UI update
        const body = document.body;
        const originalDisplay = body.style.display;
        body.style.display = 'none';
        body.offsetHeight; // Force reflow
        body.style.display = originalDisplay;
        
        // Update any dynamic content
        this.updateDynamicContent();
        
        // Trigger a custom event for components that need to update
        document.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { language: this.currentLanguage }
        }));
        
        console.log('🔄 Forced UI refresh completed');
    },
    
    // Update dynamic content after language change
    updateDynamicContent() {
        // Update current language display in nav
        const langButton = document.querySelector('#currentLang');
        if (langButton && this.currentLanguage) {
            const langFlags = {
                'he': '🇮🇱 עברית',
                'en': '🇺🇸 English',
                'ru': '🇷🇺 Русский', 
                'ar': '🇸🇦 العربية'
            };
            langButton.textContent = langFlags[this.currentLanguage];
            console.log(`🏷️ Updated language button to: ${langFlags[this.currentLanguage]}`);
        }
        
        // Update any other language-dependent elements
        const languageElements = document.querySelectorAll('.language-dependent');
        languageElements.forEach(element => {
            // Force re-evaluation of language-dependent content
            element.dispatchEvent(new CustomEvent('languageUpdate'));
        });
        
        // Update any other dynamic elements
        this.updateTimeElements();
        
        console.log('✅ Dynamic content updated for language:', this.currentLanguage);
    },
    
    // Update time-based elements
    updateTimeElements() {
        const timeElements = document.querySelectorAll('[data-time-format]');
        timeElements.forEach(element => {
            // Update time format based on current language
            const format = element.getAttribute('data-time-format');
            if (format === 'hours') {
                // Update business hours display
                this.updateBusinessHours(element);
            }
        });
    },
    
    // Update business hours display
    updateBusinessHours(element) {
        const translations = window.translations[this.currentLanguage];
        if (translations) {
            // Update hours display based on current language
            console.log('⏰ Updated business hours for language:', this.currentLanguage);
        }
    },
    
    // Toggle dark mode
    toggleDarkMode() {
        this.darkMode = !this.darkMode;
        this.settings.darkMode = this.darkMode;
        this.saveSettings();
        
        document.documentElement.classList.toggle('dark', this.darkMode);
        
        this.showNotification(
            this.darkMode ? 'מצב לילה הופעל' : 'מצב לילה כובה', 
            'success'
        );
    },
    
    // Setup modals
    setupModals() {
        // Enhanced modal functionality
        document.addEventListener('click', (e) => {
            // Close modals when clicking outside
            if (e.target.classList.contains('modal-backdrop')) {
                this.closeModal(e.target.closest('.modal').id);
            }
            
            // Close modals with close button
            if (e.target.classList.contains('close-modal')) {
                this.closeModal(e.target.closest('.modal').id);
            }
        });
        
        // Close modals with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const openModal = document.querySelector('.modal:not(.opacity-0)');
                if (openModal) {
                    this.closeModal(openModal.id);
                }
            }
        });
    },
    
    // Initialize components
    initializeComponents() {
        // Initialize calendar if exists
        if (typeof initCalendar === 'function') {
            initCalendar();
        }
        
        // Initialize chatbot if exists
        if (typeof initChatbot === 'function') {
            initChatbot();
        }
        
        // Check if user is admin
        this.checkAdminStatus();
    },
    
    // Check admin status
    checkAdminStatus() {
        const isAdmin = localStorage.getItem('medicaltlv_admin_session');
        if (isAdmin) {
            this.isAdmin = true;
            this.showAdminButton();
        }
    },
    
    // Show admin button
    showAdminButton() {
        const adminBtn = document.getElementById('adminPanelBtn');
        if (adminBtn) {
            adminBtn.classList.remove('hidden');
        }
    },
    
    // Start animations
    startAnimations() {
        // Stagger animation for cards
        const cards = document.querySelectorAll('.glass-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate-fade-in-up');
            }, index * 100);
        });
    },
    
    // Hide loading screen
    hideLoadingScreen() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loadingScreen');
            if (loadingScreen) {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 300);
            }
        }, 1500);
    },
    
    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 ${
            type === 'success' ? 'bg-green-500 text-white' :
            type === 'error' ? 'bg-red-500 text-white' :
            type === 'warning' ? 'bg-yellow-500 text-black' :
            'bg-blue-500 text-white'
        }`;
        notification.innerHTML = `
            <div class="flex items-center space-x-2">
                <i class="fas ${
                    type === 'success' ? 'fa-check-circle' :
                    type === 'error' ? 'fa-exclamation-circle' :
                    type === 'warning' ? 'fa-exclamation-triangle' :
                    'fa-info-circle'
                }"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    },
    
    // Open modal
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('opacity-0', 'invisible');
            modal.classList.add('opacity-100', 'visible');
            document.body.style.overflow = 'hidden';
        }
    },
    
    // Close modal
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('opacity-0', 'invisible');
            modal.classList.remove('opacity-100', 'visible');
            document.body.style.overflow = 'auto';
        }
    },
    
    // Handle scroll events
    handleScroll() {
        const scrollPosition = window.scrollY;
        
        // Track engagement
        if (scrollPosition > 1000 && !localStorage.getItem('medicaltlv_deep_engagement')) {
            localStorage.setItem('medicaltlv_deep_engagement', 'true');
            this.trackDeepEngagement();
        }
    },
    
    // Track deep engagement
    trackDeepEngagement() {
        const engagement = JSON.parse(localStorage.getItem('medicaltlv_engagement') || '{}');
        const sessionId = this.sessionId || 'default';
        
        if (engagement[sessionId]) {
            engagement[sessionId].deepEngagement = true;
            engagement[sessionId].lastActivity = Date.now();
            localStorage.setItem('medicaltlv_engagement', JSON.stringify(engagement));
        }
    },
    
    // Handle resize events
    handleResize() {
        this.detectDevice();
    },
    
    // Initialize session tracking
    initSessionTracking() {
        this.sessionId = localStorage.getItem('medicaltlv_session_id') || 
                        'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('medicaltlv_session_id', this.sessionId);
        
        // Track session start
        const sessions = JSON.parse(localStorage.getItem('medicaltlv_sessions') || '[]');
        sessions.push({
            sessionId: this.sessionId,
            startTime: Date.now(),
            userAgent: navigator.userAgent,
            referrer: document.referrer,
            page: window.location.pathname
        });
        
        // Keep only last 10 sessions
        if (sessions.length > 10) sessions.shift();
        localStorage.setItem('medicaltlv_sessions', JSON.stringify(sessions));
        
        // Initialize engagement tracking
        const engagement = JSON.parse(localStorage.getItem('medicaltlv_engagement') || '{}');
        if (!engagement[this.sessionId]) {
            engagement[this.sessionId] = {
                startTime: Date.now(),
                pageViews: 1,
                chatInteractions: 0,
                timeSpent: 0,
                interests: [],
                lastActivity: Date.now()
            };
            localStorage.setItem('medicaltlv_engagement', JSON.stringify(engagement));
        }
    },
    
    // Send data to Google Sheets
    async sendToGoogleSheets(data) {
        console.log('📊 Sending data to Google Sheets:', data);
        
        try {
            // Format data for Google Sheets
            const sheetsData = {
                timestamp: new Date().toLocaleString('he-IL'),
                name: data.name || '',
                phone: data.phone || '',
                email: data.email || '',
                treatment: data.treatment || '',
                date: data.date || '',
                time: data.time || '',
                notes: data.notes || '',
                source: 'Medical TLV Website',
                status: 'חדש',
                followUp: '',
                priority: this.getTreatmentPriority(data.treatment)
            };
            
            // Google Apps Script Web App URL
            // להגדרה: לך ל-https://script.google.com/
            // צור פרויקט חדש עם הקוד מהקובץ GOOGLE_SHEETS_SETUP.md
            // פרסם כ-Web App והחלף את הURL למטה
            const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxGN7rGOFNlAPQe85rVtH1D8YJfVZC_3Zl-7qA/exec';
            
            // אם עדיין לא הוגדר, הראה הוראות
            if (GOOGLE_SCRIPT_URL.includes('YOUR_SCRIPT_ID_HERE')) {
                console.warn('⚠️ Google Sheets לא מוגדר עדיין');
                this.showGoogleSheetsSetupInstructions();
                this.saveLeadLocally(sheetsData);
                return false;
            }
            
            console.log('📤 Sending to Google Sheets URL:', GOOGLE_SCRIPT_URL);
            
            // Send to Google Sheets with timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
            
            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(sheetsData),
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            console.log('✅ Data sent to Google Sheets successfully');
            console.log('📊 Spreadsheet ID: 1yTzBVYBpCyxBoS1SOpUdMXmni7rVlI-jPjyfUlioxk');
            
            // Also save locally as backup
            this.saveLeadLocally(sheetsData);
            
            return true;
            
        } catch (error) {
            if (error.name === 'AbortError') {
                console.warn('⏰ Google Sheets request timed out');
            } else {
                console.error('❌ Error sending to Google Sheets:', error);
            }
            
            console.log('💾 Saving locally as backup');
            
            // Save locally as fallback
            try {
                this.saveLeadLocally({
                    timestamp: new Date().toLocaleString('he-IL'),
                    name: data.name || '',
                    phone: data.phone || '',
                    email: data.email || '',
                    treatment: data.treatment || '',
                    date: data.date || '',
                    time: data.time || '',
                    notes: data.notes || '',
                    source: 'Medical TLV Website',
                    status: 'חדש - גיבוי מקומי',
                    followUp: '',
                    priority: this.getTreatmentPriority(data.treatment)
                });
            } catch (saveError) {
                console.error('❌ Error saving locally:', saveError);
            }
            
            return false;
        }
    },

    // Show Google Sheets setup instructions
    showGoogleSheetsSetupInstructions() {
        console.group('📊 הגדרת Google Sheets');
        console.log('🔧 כדי להפעיל שליחה אוטומטית ל-Google Sheets:');
        console.log('1. לך ל-https://script.google.com/');
        console.log('2. צור פרויקט חדש');
        console.log('3. העתק את הקוד מהקובץ GOOGLE_SHEETS_SETUP.md');
        console.log('4. פרסם כ-Web App');
        console.log('5. החלף את הURL בקוד');
        console.log('📋 היעד: https://docs.google.com/spreadsheets/d/1yTzBVYBpCyxBoS1SOpUdMXmni7rVlI-jPjyfUlioxk');
        console.groupEnd();
    },

    // Enhanced email sending with real email service integration
    async sendRealEmail(data) {
        console.log('📧 Sending real email notification...');
        
        try {
            // Use the enhanced EmailJS function
            const emailSent = await sendRealEmailEnhanced({
                name: data.name,
                email: data.email,
                phone: data.phone,
                subject: 'תור חדש - Medical TLV',
                message: this.formatEmailMessage(data),
                treatment: data.treatment,
                date: data.date,
                time: data.time,
                notes: data.notes
            });
            
            if (emailSent) {
                console.log('✅ Real email sent successfully');
                return true;
            } else {
                console.log('📧 Real email failed, using mailto fallback');
                this.sendEmailRequest(data);
                return false;
            }
            
        } catch (error) {
            console.error('❌ Email sending failed:', error);
            console.log('📧 Using mailto fallback');
            this.sendEmailRequest(data);
            return false;
        }
    },
    
    // Format email message
    formatEmailMessage(data) {
        const dateFormatted = data.date ? 
            new Date(data.date).toLocaleDateString('he-IL') : 'לא צוין';
            
        return `
שלום,

התקבלה בקשת תור חדשה באתר Medical TLV:

פרטי המטופל:
- שם: ${data.name}
- טלפון: ${data.phone}
- אימייל: ${data.email}
- טיפול מבוקש: ${data.treatment}
- תאריך מועדף: ${dateFormatted}
- שעה מועדפת: ${data.time || 'לא צוינה'}
- הערות: ${data.notes || 'אין'}

נשלח ב: ${new Date().toLocaleString('he-IL')}

אנא צרו קשר עם המטופל בהקדם.

בברכה,
מערכת Medical TLV
        `.trim();
    },

    // Get treatment priority for lead scoring
    getTreatmentPriority(treatment) {
        const priorities = {
            'השתלות שיניים': 'גבוה',
            'יישור שיניים': 'גבוה', 
            'הלבנת שיניים': 'בינוני',
            'כתרים ועטרות': 'גבוה',
            'טיפולי שורש': 'גבוה',
            'ניקוי שיניים': 'נמוך',
            'ייעוץ ראשוני': 'בינוני'
        };
        
        return priorities[treatment] || 'בינוני';
    },

    // Save lead locally as backup
    saveLeadLocally(data) {
        try {
            const leads = JSON.parse(localStorage.getItem('medicaltlv_leads') || '[]');
            
            // Create a clean lead object
            const lead = {
                id: 'lead_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
                timestamp: data.timestamp || new Date().toLocaleString('he-IL'),
                name: data.name || '',
                phone: data.phone || '',
                email: data.email || '',
                treatment: data.treatment || '',
                date: data.date || '',
                time: data.time || '',
                notes: data.notes || '',
                source: data.source || 'Medical TLV Website',
                status: data.status || 'חדש',
                followUp: data.followUp || '',
                priority: data.priority || 'בינוני',
                localTimestamp: new Date().toISOString(),
                synced: false
            };
            
            leads.push(lead);
            
            // Keep only last 100 leads locally to avoid storage issues
            if (leads.length > 100) {
                leads.splice(0, leads.length - 100);
            }
            
            localStorage.setItem('medicaltlv_leads', JSON.stringify(leads));
            console.log('💾 Lead saved locally as backup:', lead.id);
            
            // Update lead counter
            const leadCount = leads.length;
            localStorage.setItem('medicaltlv_lead_count', leadCount.toString());
            
            return lead.id;
            
        } catch (error) {
            console.error('❌ Error saving lead locally:', error);
            
            // Fallback: save to session storage
            try {
                const sessionLeads = JSON.parse(sessionStorage.getItem('medicaltlv_session_leads') || '[]');
                sessionLeads.push({
                    ...data,
                    id: 'session_' + Date.now(),
                    timestamp: new Date().toISOString()
                });
                sessionStorage.setItem('medicaltlv_session_leads', JSON.stringify(sessionLeads));
                console.log('💾 Lead saved to session storage as fallback');
            } catch (sessionError) {
                console.error('❌ Failed to save to session storage too:', sessionError);
            }
            
            return null;
        }
    },

    // Get local leads count for admin
    getLocalLeadsCount() {
        try {
            const leads = JSON.parse(localStorage.getItem('medicaltlv_leads') || '[]');
            const sessionLeads = JSON.parse(sessionStorage.getItem('medicaltlv_session_leads') || '[]');
            
            return {
                localStorage: leads.length,
                sessionStorage: sessionLeads.length,
                total: leads.length + sessionLeads.length,
                lastLead: leads.length > 0 ? leads[leads.length - 1] : null
            };
        } catch (error) {
            console.error('❌ Error getting local leads count:', error);
            return { localStorage: 0, sessionStorage: 0, total: 0, lastLead: null };
        }
    },

    // Export local leads (for admin use)
    exportLocalLeads() {
        try {
            const leads = JSON.parse(localStorage.getItem('medicaltlv_leads') || '[]');
            const sessionLeads = JSON.parse(sessionStorage.getItem('medicaltlv_session_leads') || '[]');
            
            const allLeads = [...leads, ...sessionLeads];
            
            if (allLeads.length === 0) {
                console.log('📭 No local leads to export');
                return null;
            }
            
            const csvData = this.convertLeadsToCSV(allLeads);
            const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            
            if (link.download !== undefined) {
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                link.setAttribute('download', `medical-tlv-leads-${new Date().toISOString().split('T')[0]}.csv`);
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                console.log(`📁 Exported ${allLeads.length} leads to CSV`);
                return allLeads.length;
            }
        } catch (error) {
            console.error('❌ Error exporting local leads:', error);
            return null;
        }
    },

    // Convert leads to CSV format
    convertLeadsToCSV(leads) {
        const headers = ['תאריך', 'שם', 'טלפון', 'אימייל', 'טיפול', 'תאריך מועדף', 'שעה', 'הערות', 'מקור', 'סטטוס', 'עדיפות'];
        const csvData = [headers.join(',')];
        
        leads.forEach(lead => {
            const row = [
                lead.timestamp || '',
                lead.name || '',
                lead.phone || '',
                lead.email || '',
                lead.treatment || '',
                lead.date || '',
                lead.time || '',
                (lead.notes || '').replace(/,/g, ';'),
                lead.source || '',
                lead.status || '',
                lead.priority || ''
            ];
            csvData.push(row.join(','));
        });
        
        return csvData.join('\n');
    },

    // Enhanced appointment form handler with Google Sheets integration
    async handleAppointmentFormEnhanced(form) {
        console.log('📝 Processing appointment form with Google Sheets integration...');
        
        try {
            const formData = new FormData(form);
            
            // Debug: log all form data
            console.log('🔍 Raw form data:');
            for (let [key, value] of formData.entries()) {
                console.log(`  ${key}: ${value}`);
            }
            
            // Check if email sending is requested
            const sendEmail = formData.get('sendEmail') === 'on';
            console.log('📧 Send email requested:', sendEmail);
            
            // Get calendar selection if available
            let selectedDate = formData.get('date');
            let selectedTime = document.querySelector('.time-slot.selected')?.textContent;
            
            // Try to get data from calendar component if available
            if (window.MedicalTLVCalendar) {
                if (window.MedicalTLVCalendar.selectedDate) {
                    selectedDate = window.MedicalTLVCalendar.selectedDate;
                }
                if (window.MedicalTLVCalendar.selectedTime) {
                    selectedTime = window.MedicalTLVCalendar.selectedTime;
                }
            }
            
            // Convert treatment value to Hebrew name
            const treatmentNames = {
                'implants': 'השתלות שיניים',
                'whitening': 'הלבנת שיניים',
                'orthodontics': 'יישור שיניים',
                'crowns': 'כתרים ועטרות',
                'root-canal': 'טיפולי שורש',
                'cleaning': 'ניקוי שיניים',
                'consultation': 'ייעוץ ראשוני',
                'other': 'אחר'
            };
            
            const treatmentValue = formData.get('treatment');
            console.log('🔍 Treatment value from form:', treatmentValue);
            
            // Handle empty treatment value - Allow "other" as valid option
            if (!treatmentValue || treatmentValue.trim() === '') {
                console.warn('⚠️ No treatment selected');
                this.showNotification('אנא בחר סוג טיפול', 'error');
                return;
            }
            
            // Convert treatment to Hebrew - handle "other" and fallback to original value
            let treatmentName;
            if (treatmentNames[treatmentValue]) {
                treatmentName = treatmentNames[treatmentValue];
            } else if (treatmentValue === 'other') {
                treatmentName = 'אחר';
            } else {
                // If it's already in Hebrew, keep it
                treatmentName = treatmentValue;
            }
            console.log('🔍 Treatment name after conversion:', treatmentName);
            
            const data = {
                name: formData.get('name')?.trim() || '',
                phone: formData.get('phone')?.trim() || '',
                email: formData.get('email')?.trim() || '',
                treatment: treatmentName,
                date: selectedDate || '',
                time: selectedTime || '',
                notes: formData.get('notes')?.trim() || ''
            };
            
            console.log('📋 Final form data collected:', data);
            
            // Enhanced validation with better error messages
            const missingFields = [];
            if (!data.name) missingFields.push('שם מלא');
            if (!data.phone) missingFields.push('מספר טלפון');
            if (!data.treatment || data.treatment === '') missingFields.push('סוג טיפול');
            
            if (missingFields.length > 0) {
                console.warn('⚠️ Form validation failed - missing required fields:', missingFields);
                const errorMsg = `אנא מלא את השדות הבאים: ${missingFields.join(', ')}`;
                this.showNotification(errorMsg, 'error');
                
                // Focus on first missing field
                if (!data.name) {
                    form.querySelector('input[name="name"]')?.focus();
                } else if (!data.phone) {
                    form.querySelector('input[name="phone"]')?.focus();
                } else if (!data.treatment) {
                    form.querySelector('select[name="treatment"]')?.focus();
                }
                return;
            }
            
            console.log('✅ Form validation passed');
            
            // Show processing notification
            this.showNotification('שולח נתונים...', 'info');
            
            // Send to Google Sheets first (with error handling)
            console.log('📊 Attempting to send to Google Sheets...');
            let sheetsSuccess = false;
            try {
                sheetsSuccess = await this.sendToGoogleSheets(data);
                console.log('📊 Google Sheets result:', sheetsSuccess);
            } catch (error) {
                console.error('❌ Google Sheets error:', error);
                sheetsSuccess = false;
            }
            
            // Send request based on user choice (continue even if Google Sheets fails)
            console.log('📱 Sending to communication channels...');
            try {
                if (sendEmail) {
                    console.log('📧 Sending to both WhatsApp and Email');
                    await this.sendToWhatsAppAndEmail(data);
                } else {
                    console.log('📱 Sending to WhatsApp only');
                    this.sendAppointmentRequest(data);
                }
            } catch (error) {
                console.error('❌ Communication channels error:', error);
                // Continue with success message anyway
            }
            
            // Add delay before closing modal to ensure WhatsApp opens
            setTimeout(() => {
                try {
                    // Show success notification
                    const successMsg = sheetsSuccess 
                        ? 'בקשת התור נשלחה ונשמרה במערכת! נחזור אליך בהקדם'
                        : 'בקשת התור נשלחה! נחזור אליך לאישור';
                        
                    this.showNotification(successMsg, 'success');
                    
                    // Show lead tracking status
                    this.showLeadTrackingStatus(sheetsSuccess, data);
                    
                    // Close modal and reset form
                    console.log('🔄 Closing modal and resetting form...');
                    this.closeModal('appointmentModal');
                    form.reset();
                    
                    // Reset calendar selection if available
                    if (window.MedicalTLVCalendar) {
                        window.MedicalTLVCalendar.selectedDate = null;
                        window.MedicalTLVCalendar.selectedTime = null;
                        // Re-render calendar to clear selections
                        if (typeof window.MedicalTLVCalendar.renderCalendar === 'function') {
                            window.MedicalTLVCalendar.renderCalendar();
                        }
                    }
                    
                    console.log('🎯 Enhanced appointment form processing complete');
                } catch (error) {
                    console.error('❌ Error in success handler:', error);
                    this.showNotification('התרחשה שגיאה, אבל הבקשה נשלחה', 'warning');
                }
            }, 1000); // Wait 1 second for WhatsApp to open
            
        } catch (error) {
            console.error('❌ Critical error in form handler:', error);
            this.showNotification('התרחשה שגיאה בשליחת הטופס. אנא נסה שוב', 'error');
        }
    },
    
    // Show lead tracking status to user
    showLeadTrackingStatus(success, data) {
        const now = new Date().toLocaleString('he-IL');
        let message = `📋 פרטי התור נשמרו במערכת!\n\n`;
        message += `👤 שם: ${data.name}\n`;
        message += `📱 טלפון: ${data.phone}\n`;
        message += `🩺 טיפול: ${data.treatment}\n`;
        message += `⏰ זמן שמירה: ${now}\n\n`;
        
        if (success) {
            message += `✅ נשמר בגוגל שייטס\n✅ נשלחה התראה למרפאה\n✅ גיבוי מקומי נוצר`;
        } else {
            message += `⚠️ נשמר בגיבוי מקומי\n📧 התראת מייל נשלחה\n💾 יועבר לגוגל שייטס כשהחיבור יחזור`;
        }
        
        message += `\n\nהמרפאה תחזור אליך תוך 2-4 שעות 📞`;
        
        console.log('📊 Lead tracking status:', message);
        
        // Show detailed notification in console for debugging
        console.log('🔍 Lead details:', {
            saved: success,
            timestamp: now,
            data: data,
            priority: this.getTreatmentPriority(data.treatment)
        });
    },
    
    // Get local leads count for admin
    getLocalLeadsCount() {
        try {
            const leads = JSON.parse(localStorage.getItem('medicaltlv_leads') || '[]');
            const sessionLeads = JSON.parse(sessionStorage.getItem('medicaltlv_session_leads') || '[]');
            
            return {
                localStorage: leads.length,
                sessionStorage: sessionLeads.length,
                total: leads.length + sessionLeads.length,
                lastLead: leads.length > 0 ? leads[leads.length - 1] : null
            };
        } catch (error) {
            console.error('❌ Error getting local leads count:', error);
            return { localStorage: 0, sessionStorage: 0, total: 0, lastLead: null };
        }
    },

    // Export local leads (for admin use)
    exportLocalLeads() {
        try {
            const leads = JSON.parse(localStorage.getItem('medicaltlv_leads') || '[]');
            const sessionLeads = JSON.parse(sessionStorage.getItem('medicaltlv_session_leads') || '[]');
            
            const allLeads = [...leads, ...sessionLeads];
            
            if (allLeads.length === 0) {
                console.log('📭 No local leads to export');
                return null;
            }
            
            const csvData = this.convertLeadsToCSV(allLeads);
            const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            
            if (link.download !== undefined) {
                const url = URL.createObjectURL(blob);
                link.setAttribute('href', url);
                link.setAttribute('download', `medical-tlv-leads-${new Date().toISOString().split('T')[0]}.csv`);
                link.style.visibility = 'hidden';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                console.log(`📁 Exported ${allLeads.length} leads to CSV`);
                return allLeads.length;
            }
        } catch (error) {
            console.error('❌ Error exporting local leads:', error);
            return null;
        }
    },

    // Convert leads to CSV format
    convertLeadsToCSV(leads) {
        const headers = ['תאריך', 'שם', 'טלפון', 'אימייל', 'טיפול', 'תאריך מועדף', 'שעה', 'הערות', 'מקור', 'סטטוס', 'עדיפות'];
        const csvData = [headers.join(',')];
        
        leads.forEach(lead => {
            const row = [
                lead.timestamp || '',
                lead.name || '',
                lead.phone || '',
                lead.email || '',
                lead.treatment || '',
                lead.date || '',
                lead.time || '',
                (lead.notes || '').replace(/,/g, ';'),
                lead.source || '',
                lead.status || '',
                lead.priority || ''
            ];
            csvData.push(row.join(','));
        });
        
        return csvData.join('\n');
    },

    // Show lead tracking status to user
    showLeadTrackingStatus(success, data) {
        const now = new Date().toLocaleString('he-IL');
        let message = `📋 פרטי התור נשמרו במערכת!\n\n`;
        message += `👤 שם: ${data.name}\n`;
        message += `📱 טלפון: ${data.phone}\n`;
        message += `🩺 טיפול: ${data.treatment}\n`;
        message += `⏰ זמן שמירה: ${now}\n\n`;
        
        if (success) {
            message += `✅ נשמר בגוגל שייטס\n✅ נשלחה התראה למרפאה\n✅ גיבוי מקומי נוצר`;
        } else {
            message += `⚠️ נשמר בגיבוי מקומי\n📧 התראת מייל נשלחה\n💾 יועבר לגוגל שייטס כשהחיבור יחזור`;
        }
        
        message += `\n\nהמרפאה תחזור אליך תוך 2-4 שעות 📞`;
        
        console.log('📊 Lead tracking status:', message);
        
        // Show detailed notification in console for debugging
        console.log('🔍 Lead details:', {
            saved: success,
            timestamp: now,
            data: data,
            priority: this.getTreatmentPriority(data.treatment)
        });
    }
};
function openAppointmentModal() {
    MedicalTLVApp.openModal('appointmentModal');
}

// Payment calculator removed - all services now redirect to consultation booking
function openPaymentCalculator(treatment, amount) {
    openAppointmentModal();
}

function closeModal(modalId) {
    MedicalTLVApp.closeModal(modalId);
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function openVideoModal(videoUrl) {
    const modal = document.getElementById('videoModal');
    const content = document.getElementById('videoModalContent');
    const title = document.getElementById('videoModalTitle');
    
    // טעינה ראשונית
    content.innerHTML = `
        <div class="flex items-center justify-center h-full bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white rounded-lg">
            <div class="text-center">
                <div class="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 mx-auto animate-spin">
                    <i class="fas fa-spinner text-4xl text-purple-300"></i>
                </div>
                <h3 class="text-2xl font-bold mb-2 text-purple-200">טוען וידאו...</h3>
                <p class="text-purple-300">אנא המתן רגע</p>
            </div>
        </div>
    `;
    
    // פתיחת המודאל מיד
    MedicalTLVApp.openModal('videoModal');
    
    // הגדרת כותרת ותוכן בהתאם לסרטון
    setTimeout(() => {
        let videoTitle = '🎬 נגן וידאו';
        let videoContent = '';
        
        if (videoUrl.includes('dQw4w9WgXcQ')) {
            videoTitle = '🏥 סיור במרפאה המתקדמת - Medical TLV';
            videoContent = createYouTubeEmbed(videoUrl, '🏥 צפו בסיור המלא במרפאה שלנו המתקדמת והמודרנית');
        } else if (videoUrl.includes('yCmC3HNJFEg')) {
            videoTitle = '👨‍⚕️ ד"ר יבגני בפעולה - הטיפולים המתקדמים שלנו';
            videoContent = createYouTubeEmbed(videoUrl, '👨‍⚕️ ראו את ד"ר יבגני מבצע טיפולים מתקדמים');
        } else if (videoUrl.includes('ZvB4Uco0QFs')) {
            videoTitle = '🔬 טכנולוגיות מתקדמות בטיפולי שיניים';
            videoContent = createYouTubeEmbed(videoUrl, '🔬 הכירו את הטכנולוגיות החדשניות שלנו');
        } else if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
            videoTitle = '📺 וידאו מהמרפאה';
            videoContent = createYouTubeEmbed(videoUrl, '📺 צפו בתוכן מיוחד מהמרפאה');
        } else {
            videoTitle = '🎬 סרטון יהיה זמין בקרוב';
            videoContent = `
                <div class="flex items-center justify-center h-full bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white rounded-lg">
                    <div class="text-center max-w-md mx-auto p-8">
                        <div class="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center mb-8 mx-auto">
                            <i class="fas fa-video text-6xl text-purple-300"></i>
                        </div>
                        <h3 class="text-3xl font-bold mb-4 text-purple-200">סרטון יהיה זמין בקרוב</h3>
                        <p class="text-purple-300 text-lg mb-6">אנחנו עובדים על הכנת תוכן מיוחד עבורכם</p>
                        <div class="space-y-2">
                            <p class="text-sm text-purple-400">בינתיים, תוכלו:</p>
                            <button onclick="openAppointmentModal()" class="btn-primary w-full">
                                <i class="fas fa-calendar mr-2"></i>לקבוע תור
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
        
        title.textContent = videoTitle;
        content.innerHTML = videoContent;
    }, 500);
}

function createYouTubeEmbed(videoUrl, description) {
    const videoId = videoUrl.includes('youtu.be') ? 
        videoUrl.split('/').pop().split('?')[0] : 
        videoUrl.split('v=')[1]?.split('&')[0];
    
    if (!videoId) {
        return `
            <div class="flex items-center justify-center h-full bg-red-900 text-white rounded-lg">
                <div class="text-center">
                    <i class="fas fa-exclamation-triangle text-6xl mb-4"></i>
                    <h3 class="text-2xl font-bold">שגיאה בטעינת הוידאו</h3>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="relative bg-black rounded-lg overflow-hidden h-full">
            <iframe width="100%" height="100%" 
                src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&showinfo=0&modestbranding=1&iv_load_policy=3" 
                frameborder="0" allowfullscreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                title="${description}">
            </iframe>
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"></div>
        </div>
    `;
}

function closeVideoModal() {
    const content = document.getElementById('videoModalContent');
    
    // אנימציה של סגירה
    content.innerHTML = `
        <div class="flex items-center justify-center h-full bg-gradient-to-br from-gray-900 to-black text-white rounded-lg">
            <div class="text-center">
                <div class="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <i class="fas fa-times text-2xl text-gray-400"></i>
                </div>
                <p class="text-gray-400">סוגר נגן...</p>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        content.innerHTML = '';
        MedicalTLVApp.closeModal('videoModal');
    }, 300);
}

function shareToWhatsApp() {
    const message = `🦷 *Medical TLV - מרפאת שיניים יוקרתית*\n\nראו את התוצאות המרשימות שלנו!\n\n${window.location.href}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

function openMap() {
    const address = encodeURIComponent(MedicalTLVApp.settings.address);
    const mapsUrl = `https://www.google.com/maps/search/${address}`;
    window.open(mapsUrl, '_blank');
}

function openAdminPanel() {
    // Admin panel functionality will be implemented in admin.js
    console.log('Opening admin panel...');
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    MedicalTLVApp.init();
});

// Export for other modules
window.MedicalTLVApp = MedicalTLVApp;

// Quick consultation via WhatsApp - Enhanced
function requestQuickConsultation() {
    console.log('🚀 Starting quick consultation request...');
    
    const config = window.siteSettings || window.MEDICAL_TLV_CONFIG;
    const whatsappNumber = config?.whatsappNumber || config?.api?.whatsapp?.businessNumber || '972507773443';
    
    const message = `🦷 *בקשת ייעוץ מהיר - Medical TLV*

שלום! אני מעוניין בייעוץ חינם לטיפול שיניים.

🎯 *מה שמעניין אותי:*
• ייעוץ מקצועי ללא עלות
• הצעת מחיר מדויקת
• אפשרויות תשלום נוחות
• קביעת תור במועד הקרוב

📞 מתי נוח לכם לחזור אליי?

💬 שולח מהאתר: ${window.location.href}`;
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // שליחה לווטסאפ
    window.open(whatsappUrl, '_blank');
    
    // שליחה לגוגל שייטס גם
    const consultationData = {
        name: 'בקשת ייעוץ מהיר',
        phone: 'יצור קשר דרך ווטסאפ',
        email: '',
        treatment: 'ייעוץ ראשוני',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('he-IL', {hour: '2-digit', minute: '2-digit'}),
        notes: 'בקשת ייעוץ מהיר דרך כפתור בעמוד הראשי',
        source: 'כפתור ייעוץ מהיר'
    };
    
    if (window.MedicalTLVApp && window.MedicalTLVApp.sendToGoogleSheets) {
        window.MedicalTLVApp.sendToGoogleSheets(consultationData);
    }
    
    // הצגת הודעת אישור
    if (window.MedicalTLVApp && window.MedicalTLVApp.showNotification) {
        MedicalTLVApp.showNotification('פותח וואטסאפ לייעוץ מהיר חינם! 🎯', 'success');
    }
}

// Enhanced quick email function with real sending capability
async function sendQuickEmail() {
    console.log('📧 Starting quick email process...');
    
    // פתיחת מודאל לקבלת פרטים
    const customerData = await showQuickEmailModal();
    
    if (!customerData) {
        console.log('📧 User cancelled email');
        return;
    }
    
    // ניסיון שליחה דרך Formspree או EmailJS
    let emailSent = false;
    
    try {
        emailSent = await sendRealEmailQuick(customerData);
    } catch (error) {
        console.error('❌ Failed to send real email:', error);
    }
    
    if (!emailSent) {
        // fallback למייל רגיל
        sendFallbackEmail(customerData);
    }
    
    // שליחה לגוגל שייטס גם
    const emailData = {
        name: customerData.name || 'מייל מהיר',
        phone: customerData.phone || 'לא סופק',
        email: customerData.email || 'לא סופק',
        treatment: 'מייל מהיר',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('he-IL', {hour: '2-digit', minute: '2-digit'}),
        notes: `מייל מהיר: ${customerData.message || 'בקשת מידע כללי'}`,
        source: 'כפתור מייל מהיר'
    };
    
    if (window.MedicalTLVApp && window.MedicalTLVApp.sendToGoogleSheets) {
        window.MedicalTLVApp.sendToGoogleSheets(emailData);
    }
}

// Utility functions for quick email

// Show modal for quick email data collection
async function showQuickEmailModal() {
    return new Promise((resolve) => {
        // יצירת מודאל דינמי
        const modalHtml = `
            <div id="quickEmailModal" class="modal" style="display: flex;">
                <div class="modal-content glass-card max-w-md">
                    <div class="modal-header">
                        <h2 class="text-2xl font-bold mb-4 text-blue-600">
                            📧 שליחת מייל מהיר
                        </h2>
                        <button class="modal-close" onclick="document.getElementById('quickEmailModal').remove(); resolve(null);">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <form id="quickEmailForm" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">שם מלא *</label>
                            <input type="text" name="name" required class="form-input" placeholder="השם שלך">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">טלפון *</label>
                            <input type="tel" name="phone" required class="form-input" placeholder="05X-XXXXXXX">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">אימייל (אופציונלי)</label>
                            <input type="email" name="email" class="form-input" placeholder="your@email.com">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">נושא הפנייה *</label>
                            <select name="topic" required class="form-input">
                                <option value="">בחר נושא</option>
                                <option value="מחירים והצעות">מחירים והצעות</option>
                                <option value="קביעת תור">קביעת תור</option>
                                <option value="מידע על טיפולים">מידע על טיפולים</option>
                                <option value="אחרי טיפול">שאלות אחרי טיפול</option>
                                <option value="אחר">אחר</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">הודעה *</label>
                            <textarea name="message" required rows="3" class="form-input" 
                                placeholder="פרט על מה שאתה מעוניין..."></textarea>
                        </div>
                        
                        <div class="flex space-x-4">
                            <button type="button" class="btn-secondary flex-1" onclick="document.getElementById('quickEmailModal').remove(); resolve(null);">
                                ביטול
                            </button>
                            <button type="submit" class="btn-primary flex-1">
                                <i class="fas fa-paper-plane mr-2"></i>
                                שלח מייל
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        // הוספת המודאל לדף
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // טיפול בשליחת הטופס
        document.getElementById('quickEmailForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData);
            
            document.getElementById('quickEmailModal').remove();
            resolve(data);
        });
    });
}

// Send real email via Formspree or EmailJS
async function sendRealEmailQuick(customerData) {
    const config = window.siteSettings || {};
    
    // Try Formspree first
    if (config.api?.email?.formspree?.enabled && config.api.email.formspree.endpoint) {
        try {
            const response = await fetch(config.api.email.formspree.endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: customerData.name,
                    email: customerData.email || 'לא סופק',
                    phone: customerData.phone,
                    topic: customerData.topic,
                    message: customerData.message,
                    _subject: `מייל מהיר מ-${customerData.name} - Medical TLV`,
                    _replyto: customerData.email || config.api.email.clinicEmail
                })
            });
            
            if (response.ok) {
                console.log('✅ Email sent via Formspree');
                MedicalTLVApp.showNotification('המייל נשלח בהצלחה! נחזור אליך בהקדם 📧', 'success');
                return true;
            }
        } catch (error) {
            console.error('❌ Formspree failed:', error);
        }
    }
    
    // Try EmailJS with enhanced function
    if (config.api?.email?.emailjs?.enabled && window.emailjs) {
        try {
            const emailSent = await sendRealEmailEnhanced({
                name: customerData.name,
                email: customerData.email,
                phone: customerData.phone,
                subject: `מייל מהיר מ-${customerData.name} - Medical TLV`,
                message: `נושא: ${customerData.topic}\n\nהודעה:\n${customerData.message}`
            });
            
            if (emailSent) {
                return true;
            }
        } catch (error) {
            console.error('❌ Enhanced EmailJS failed:', error);
        }
    }
    
    return false;
}

// Fallback email using mailto
function sendFallbackEmail(customerData) {
    const subject = encodeURIComponent(`מייל מהיר מ-${customerData.name} - Medical TLV`);
    const body = encodeURIComponent(`שלום צוות Medical TLV,

פרטי הפונה:
שם: ${customerData.name}
טלפון: ${customerData.phone}
אימייל: ${customerData.email || 'לא סופק'}

נושא הפנייה: ${customerData.topic}

הודעה:
${customerData.message}

נשלח ב: ${new Date().toLocaleString('he-IL')}
דרך האתר: ${window.location.href}

אנא צרו קשר בהקדם האפשרי.

תודה!`);
    
    const mailtoLink = `mailto:medicaltlv770@gmail.com?subject=${subject}&body=${body}`;
    window.open(mailtoLink, '_blank');
    
    MedicalTLVApp.showNotification('נפתח קליינט המייל - אנא מלא ושלח 📧', 'info');
}

// Initialize EmailJS when the page loads
function initializeEmailJS() {
    if (window.emailjs && window.siteSettings?.api?.email?.emailjs?.enabled) {
        const config = window.siteSettings.api.email.emailjs;
        
        try {
            // Initialize EmailJS with the public key
            emailjs.init(config.publicKey);
            console.log('✅ EmailJS initialized successfully');
            
            // Test the service availability
            emailjs.send('test', 'test', {}, config.publicKey)
                .then(() => {
                    console.log('✅ EmailJS service is available');
                })
                .catch((error) => {
                    if (error.text && error.text.includes('Template')) {
                        console.log('✅ EmailJS service connected (template not found is expected for test)');
                    } else {
                        console.warn('⚠️ EmailJS test failed:', error);
                    }
                });
                
        } catch (error) {
            console.error('❌ EmailJS initialization failed:', error);
        }
    } else {
        console.log('📧 EmailJS not enabled or not loaded');
    }
}

// Enhanced email sending with better error handling and service setup
async function sendRealEmailEnhanced(emailData) {
    const config = window.siteSettings?.api?.email?.emailjs;
    
    if (!config?.enabled || !window.emailjs) {
        console.log('📧 EmailJS not available, using fallback');
        return false;
    }
    
    try {
        console.log('📧 Sending email via EmailJS...');
        
        // Prepare email template data
        const templateParams = {
            from_name: emailData.name || 'אנונימי',
            from_email: emailData.email || 'לא סופק',
            from_phone: emailData.phone || 'לא סופק',
            subject: emailData.subject || 'פנייה מהאתר',
            message: emailData.message || emailData.notes || 'פנייה כללית',
            to_email: config.clinicEmail || 'medicaltlv770@gmail.com',
            reply_to: emailData.email || config.clinicEmail,
            
            // Additional data for appointment emails
            treatment: emailData.treatment || '',
            preferred_date: emailData.date || '',
            preferred_time: emailData.time || '',
            
            // Metadata
            source: 'Medical TLV Website',
            timestamp: new Date().toLocaleString('he-IL'),
            page_url: window.location.href
        };
        
        // Send the email
        const response = await emailjs.send(
            config.serviceId,
            config.templateId,
            templateParams,
            config.publicKey
        );
        
        console.log('✅ Email sent successfully via EmailJS:', response);
        
        if (window.MedicalTLVApp?.showNotification) {
            MedicalTLVApp.showNotification('האימייל נשלח בהצלחה! נחזור אליך בהקדם 📧', 'success');
        }
        
        return true;
        
    } catch (error) {
        console.error('❌ EmailJS sending failed:', error);
        
        if (window.MedicalTLVApp?.showNotification) {
            MedicalTLVApp.showNotification('שליחת האימייל נכשלה, נסה שוב או צור קשר טלפונית', 'error');
        }
        
        return false;
    }
}
