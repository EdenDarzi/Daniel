// Medical TLV Chatbot - Advanced AI Assistant
// Version: 2.0.0

const MedicalTLVChatbot = {
    isOpen: false,
    conversationHistory: [],
    currentContext: null,
    
    // Smart responses database
    responses: {
        // Greetings
        'שלום': 'שלום! 👋 אני עוזר Medical TLV הדיגיטלי. איך אוכל לעזור לך היום?',
        'היי': 'היי! 😊 נשמח לעזור לך עם כל שאלה על טיפולי שיניים',
        'בוקר טוב': 'בוקר טוב! ☀️ איך אפשר לעזור לך היום?',
        'ערב טוב': 'ערב טוב! 🌙 זמינים לכל שאלה',
        
        // Pain and emergencies
        'כאב שיניים': 'מצטער לשמוע על הכאב 😔\n\nבינתיים:\n• שטוף עם מים חמימים ומלח\n• קח משכך כאבים\n• הימנע ממזונות קרים/חמים\n\n🚨 לקביעת תור דחוף: לחץ על הכפתור למטה',
        'כאב': 'מצטער לשמוע על הכאב 😔 בואו נקבע תור דחוף לבדיקה',
        'חירום': '🚨 לחירום דנטלי:\n📞 התקשר: 0507773443\n💬 וואטסאפ מיידי\n\nאנחנו כאן לעזור!',
        'דחוף': 'מבין שזה דחוף! 🚨\nהקליק על וואטסאפ למענה מיידי או התקשר: 0507773443',
        
        // Treatments
        'השתלות שיניים': '🦷 *השתלות שיניים מתקדמות*\n\n✅ טכנולוגיה דיגיטלית\n✅ ללא כאב\n✅ תוצאות לכל החיים\n✅ חומרים איכותיים ביותר\n\n📞 לפרטים ותיאום ייעוץ אישי',
        'השתלה': '🦷 השתלות שיניים הן התמחות שלנו!\nטכנולוגיה מתקדמת + תוצאות מושלמות',
        'הלבנת שיניים': '✨ *הלבנת שיניים מקצועית*\n\n✅ תוצאות מיידיות\n✅ ללא פגיעה במינה\n✅ החזקה לשנים\n✅ טכנולוגיה אמריקאית\n\n📞 לפרטים ותיאום ייעוץ אישי',
        'הלבנה': '✨ הלבנה מקצועית תעניק לך חיוך הוליוודי!\nתוצאות מיידיות ובטוחות',
        'יישור שיניים': '🎯 *יישור שיניים מתקדם*\n\n✅ שקוף ונסתר\n✅ נוח לחיי היומיום\n✅ תוצאות מהירות\n✅ טכנולוגיה חדישה\n\n📞 לפרטים ותיאום ייעוץ אישי',
        'יישור': '🎯 יישור שיניים שקוף ומתקדם לחיוך מושלם!',
        'כתרים': '👑 כתרים מתקדמים מחומרים איכותיים\nעמידות ויופי לשנים רבות',
        'טיפול שורש': '🔧 טיפולי שורש ללא כאב עם טכנולוגיה מתקדמת\nהצלת השן הטבעית',
        'ניקוי שיניים': '🧼 ניקוי מקצועי ומניעת מחלות חניכיים\nמומלץ כל 6 חודשים',
        
        // Pricing - redirected to consultation
        'מחירים': '💰 המחירים משתנים בהתאם לסוג הטיפול והמצב האישי של כל מטופל.\n\n📞 נשמח לקבוע ייעוץ ללא עלות לקביעת תכנית טיפול והצעת מחיר מדויקת.\n\n🏥 במרפאתנו מקבלים טיפול מותאם אישית!',
        'עלות': '💰 העלויות משתנות לפי סוג הטיפול והמצב האישי\n📞 נשמח לתת הצעת מחיר מדויקת במהלך ייעוץ ללא עלות',
        'תשלומים': '💳 *אפשרויות תשלום גמישות:*\n\n✅ תכניות תשלום נוחות\n✅ תשלום בכרטיס אשראי\n✅ מזומן\n✅ העברה בנקאית\n✅ שיקים\n\n📞 נתאים לכם תכנית תשלום מותאמת במהלך הייעוץ!',
        
        // Appointment booking
        'קביעת תור': '📅 *קביעת תור*\n\nאפשרויות:\n1️⃣ וואטסאפ מיידי (מהיר ביותר)\n2️⃣ טלפון: 0507773443\n3️⃣ דרך האתר\n\nמה נוח לך?',
        'תור': '📅 בואו נקבע תור! איזה טיפול מעניין אותך?',
        'פגישה': '📅 נשמח לקבוע פגישה לייעוץ ראשוני ללא תשלום!',
        
        // Location and hours
        'כתובת': '📍 *המיקום שלנו*\n\nרחוב הרצל 123, תל אביב\n🚗 חניה חינם\n🚌 תחבורה ציבורית\n♿ נגיש לנכים\n\n🗺️ ניווט בגוגל מפות זמין',
        'מיקום': '📍 אנחנו ברחוב הרצל 123, תל אביב. חניה חינם זמינה!',
        'שעות פתיחה': '🕐 *שעות פתיחה*\n\n📅 ראשון-חמישי: 08:00-19:00\n📅 שישי: 08:00-14:00\n📅 שבת: סגור\n\n🚨 חירום: 24/7',
        'פתוח': 'אנחנו פתוחים ראשון-חמישי 08:00-19:00, שישי 08:00-14:00',
        
        // Team
        'רופאים': '👨‍⚕️ *הצוות המקצועי*\n\n🔵 ד"ר יבגני - מנהל רפואי ומומחה השתלות\n\nרופא שיניים מנוסה ומקצועי לשירותכם!',
        'צוות': '👨‍⚕️ יש לנו רופא שיניים מומחה עם ניסיון בינלאומי',
        'ד"ר יבגני': '👨‍⚕️ ד"ר יבגני - המנהל הרפואי שלנו, מומחה מוביל בהשתלות שיניים',
        
        // Technology
        'טכנולוגיה': '🔬 *טכנולוגיה מתקדמת*\n\n✅ סריקה דיגיטלית תלת-מימדית\n✅ הדמיות מחשב\n✅ מיקרוסקופ דנטלי\n✅ לייזר רפואי\n✅ חומרים מתקדמים\n\nהטכנולוגיה הכי חדישה בישראל!',
        'ציוד': '🔬 יש לנו את הציוד הכי מתקדם בישראל לטיפולי שיניים מעולים',
        
        // Insurance
        'ביטוח': '🛡️ *ביטוח וקופות חולים*\n\nעובדים עם:\n✅ כל קופות החולים\n✅ ביטוחים משלימים\n✅ ביטוח פרטי\n✅ תיוק ישיר למבטח\n\nנטפל בכל הניירות!',
        'קופת חולים': '🏥 אנחנו עובדים עם כל קופות החולים והביטוחים המשלימים',
        
        // Default responses for unknown queries
        'default': 'מעניין! 🤔 אני אעביר אותך לד"ר יבגני לייעוץ מקצועי ואישי.\n\nהוא יענה על כל שאלה ויעזור לך למצוא את הטיפול המתאים!',
        'unknown': 'אני לא בטוח שהבנתי... 🤔\nבואו נחבר אותך ישירות לצוות המקצועי שלנו לייעוץ אישי!'
    },
    
    // Quick action responses
    quickActions: {
        'כאב שיניים': {
            text: 'מצטער לשמוע על הכאב 😔 זה יכול להיות מעצבן מאוד!',
            followUp: 'בינתיים, כמה דברים שיכולים לעזור:\n• שטוף עם מים חמימים ומלח\n• קח משכך כאבים\n• הימנע ממזונות קרים/חמים\n\n🚨 חשוב לבדוק את זה מהר! תרצה לקבוע תור דחוף?',
            actions: ['קביעת תור דחוף', 'וואטסאפ עכשיו', 'התקשר']
        },
        'קביעת תור': {
            text: 'נהדר! 📅 בואו נקבע לך תור',
            followUp: 'איזה טיפול מעניין אותך?\n\n🦷 השתלות שיניים\n✨ הלבנת שיניים\n🎯 יישור שיניים\n👑 כתרים ועטרות\n🔧 טיפול שורש\n🧼 ניקוי שיניים\n📋 ייעוץ כללי',
            actions: ['וואטסאפ לקביעת תור', 'התקשר עכשיו', 'מלא טופס באתר']
        },
        'מחירים': {
            text: 'כמובן! 💰 הנה המחירון המעודכן שלנו:',
            followUp: '🦷 השתלות שיניים: החל מ-3,500₪\n✨ הלבנה: 1,200₪\n🎯 יישור שיניים: החל מ-8,000₪\n👑 כתרים ועטרות: 2,000₪\n🔧 טיפול שורש: 1,500₪\n🧼 ניקוי שיניים: 300₪\n\n💳 תשלומים: עד 60 תשלומים ללא ריבית!\n\nרוצה לדעת יותר על טיפול מסוים?',
            actions: ['קבע ייעוץ חינם', 'פרטים על טיפול', 'קביעת תור']
        }
    },
    
    // Initialize chatbot
    init() {
        this.setupEventListeners();
        this.loadConversationHistory();
        console.log('🤖 Medical TLV Chatbot initialized');
    },
    
    // Setup event listeners
    setupEventListeners() {
        const chatToggle = document.getElementById('chatToggle');
        const chatInput = document.getElementById('chatInput');
        
        if (chatToggle) {
            chatToggle.addEventListener('click', () => {
                this.toggleChat();
            });
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }
    },
    
    // Toggle chat window
    toggleChat() {
        const chatWindow = document.getElementById('chatWindow');
        const chatToggle = document.getElementById('chatToggle');
        
        this.isOpen = !this.isOpen;
        
        if (chatWindow) {
            if (this.isOpen) {
                chatWindow.classList.remove('opacity-0', 'invisible');
                chatWindow.classList.add('opacity-100', 'visible');
                chatToggle.classList.remove('animate-pulse');
                
                // Focus on input
                setTimeout(() => {
                    document.getElementById('chatInput')?.focus();
                }, 300);
                
                // Send welcome message if first time
                if (this.conversationHistory.length === 0) {
                    this.addBotMessage('שלום! 👋 אני עוזר Medical TLV הדיגיטלי. איך אוכל לעזור לך היום?');
                }
            } else {
                chatWindow.classList.add('opacity-0', 'invisible');
                chatWindow.classList.remove('opacity-100', 'visible');
                chatToggle.classList.add('animate-pulse');
            }
        }
    },
    
    // Send message
    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addUserMessage(message);
        
        // Clear input
        input.value = '';
        
        // Process message and get response
        setTimeout(() => {
            this.processMessage(message);
        }, 500);
    },
    
    // Send quick message
    sendQuickMessage(message) {
        this.addUserMessage(message);
        setTimeout(() => {
            this.processMessage(message);
        }, 500);
    },
    
    // Process incoming message
    processMessage(message) {
        const lowerMessage = message.toLowerCase().trim();
        
        // Find best response
        let response = this.findBestResponse(lowerMessage);
        
        // Add to conversation history
        this.conversationHistory.push({
            user: message,
            bot: response,
            timestamp: new Date()
        });
        
        // Add bot response
        this.addBotMessage(response);
        
        // Add follow-up actions if needed
        this.addFollowUpActions(lowerMessage);
        
        // Save conversation
        this.saveConversationHistory();
    },
    
    // Find best response using AI-like matching
    findBestResponse(message) {
        // Exact matches first
        for (const [key, value] of Object.entries(this.responses)) {
            if (message.includes(key)) {
                return value;
            }
        }
        
        // Fuzzy matching for common variations
        const variations = {
            'כאב': ['כואב', 'כאבים', 'כואבת', 'צער'],
            'תור': ['תורים', 'פגישה', 'פגישות', 'לקבוע'],
            'מחיר': ['מחירים', 'עלות', 'כמה עולה', 'כסף'],
            'השתלה': ['השתלות', 'השתלת'],
            'הלבנה': ['הלבנת', 'להלבין'],
            'יישור': ['יישר', 'לייש', 'ליישר'],
            'שעות': ['שעה', 'פתוח', 'סגור', 'זמני']
        };
        
        for (const [key, variants] of Object.entries(variations)) {
            if (variants.some(variant => message.includes(variant)) && this.responses[key]) {
                return this.responses[key];
            }
        }
        
        // Context-aware responses
        if (message.includes('שלום') || message.includes('היי') || message.includes('בוקר') || message.includes('ערב')) {
            return this.responses['שלום'];
        }
        
        // Default response
        return this.responses['default'];
    },
    
    // Add follow-up actions
    addFollowUpActions(message) {
        const actions = this.quickActions[message];
        if (actions) {
            setTimeout(() => {
                this.addBotMessage(actions.followUp);
                this.addActionButtons(actions.actions);
            }, 1000);
        }
    },
    
    // Add user message to chat
    addUserMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'user-message flex justify-end mb-3';
        messageDiv.innerHTML = `
            <div class="message-content bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-lg max-w-xs break-words">
                ${this.escapeHtml(message)}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    },
    
    // Add bot message to chat
    addBotMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'bot-message flex mb-3';
        messageDiv.innerHTML = `
            <div class="message-content bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-3 rounded-lg max-w-xs break-words">
                ${this.formatMessage(message)}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Typing animation
        this.showTypingAnimation();
    },
    
    // Add action buttons
    addActionButtons(actions) {
        if (!actions || actions.length === 0) return;
        
        const chatMessages = document.getElementById('chatMessages');
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'message bot-message flex flex-wrap gap-2 justify-center my-3';
        
        actions.forEach(action => {
            const button = document.createElement('button');
            button.className = 'bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors';
            button.textContent = action;
            button.onclick = () => this.handleActionButton(action);
            buttonContainer.appendChild(button);
        });
        
        chatMessages.appendChild(buttonContainer);
        this.scrollToBottom();
    },
    
    // Handle action button clicks
    handleActionButton(action) {
        if (action.includes('קבע ייעוץ חינם')) {
            const treatment = action.replace('קבע ייעוץ חינם ', '');
            const treatmentMap = {
                'השתלות': { name: 'השתלות שיניים', price: 3500 },
                'הלבנה': { name: 'הלבנת שיניים', price: 1200 },
                'יישור': { name: 'יישור שיניים', price: 8000 }
            };
            
            const treatmentData = treatmentMap[treatment];
            if (treatmentData && window.openAppointmentModal) {
                window.openAppointmentModal(treatmentData.name, treatmentData.price);
            }
        } else if (action === 'התקשר עכשיו') {
            this.sendUrgentWhatsApp();
        } else if (action === 'קבע ייעוץ חינם') {
            if (window.openAppointmentModal) {
                window.openAppointmentModal('בחר טיפול', 0);
            }
        }
        
        // Track action
        this.trackUserInterest('action_' + action.toLowerCase().replace(/\s+/g, '_'));
    },
    
    // Enhanced user engagement tracking
    trackUserEngagement() {
        const engagement = JSON.parse(localStorage.getItem('medicaltlv_engagement') || '{}');
        const sessionId = this.sessionId;
        
        if (!engagement[sessionId]) {
            engagement[sessionId] = {
                startTime: Date.now(),
                pageViews: 0,
                calculatorUsage: 0,
                chatInteractions: 0,
                timeSpent: 0,
                interests: [],
                lastActivity: Date.now()
            };
        }
        
        engagement[sessionId].pageViews++;
        engagement[sessionId].lastActivity = Date.now();
        
        localStorage.setItem('medicaltlv_engagement', JSON.stringify(engagement));
        
        // Check for high engagement users
        this.checkHighEngagement(engagement[sessionId]);
    },
    
    // Check for high engagement users
    checkHighEngagement(userSession) {
        const timeSpent = Date.now() - userSession.startTime;
        const isHighEngagement = (
            timeSpent > 5 * 60 * 1000 || // 5 minutes on site
            userSession.calculatorUsage > 2 || // Used calculator multiple times
            userSession.chatInteractions > 5 // Active chat user
        );
        
        if (isHighEngagement && !localStorage.getItem('medicaltlv_vip_offer_shown')) {
            setTimeout(() => {
                this.showVIPOffer();
            }, 2000);
        }
    },
    
    // Show VIP offer for engaged users
    showVIPOffer() {
        localStorage.setItem('medicaltlv_vip_offer_shown', 'true');
        
        const vipOffer = document.createElement('div');
        vipOffer.className = 'fixed bottom-4 left-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-xl shadow-2xl z-50 max-w-sm vip-offer';
        vipOffer.innerHTML = `
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center">
                    <div class="text-2xl mr-2">👑</div>
                    <span class="font-bold">הצעה VIP מיוחדת!</span>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-gray-200">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <p class="text-sm mb-3 leading-relaxed">
                רואים שאתם רציניים! קבלו <strong>20% הנחה</strong> על כל טיפול + ייעוץ VIP חינם
            </p>
            <div class="space-y-2">
                <button onclick="MedicalTLVChatbot.sendVIPWhatsApp(); this.parentElement.parentElement.remove();" 
                        class="w-full bg-white text-purple-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                    <i class="fab fa-whatsapp mr-2"></i>
                    תפסו את ההצעה!
                </button>
                <div class="text-xs text-center text-purple-200">
                    ⏰ ההצעה תפוג תוך 24 שעות
                </div>
            </div>
        `;
        
        document.body.appendChild(vipOffer);
        
        // Add animation
        setTimeout(() => {
            vipOffer.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto-remove after 20 seconds
        setTimeout(() => {
            if (document.body.contains(vipOffer)) {
                vipOffer.style.transform = 'translateX(-100%)';
                setTimeout(() => vipOffer.remove(), 300);
            }
        }, 20000);
    },
    
    // Send VIP WhatsApp message
    sendVIPWhatsApp() {
        const now = new Date();
        const timeText = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const message = `👑 *הצעה VIP מיוחדת - Medical TLV* 👑\n\n` +
                       `⏰ *נשלח ב:* ${timeText}\n\n` +
                       `🌟 *קיבלתי הצעה VIP באתר:*\n` +
                       `✅ 20% הנחה על כל טיפול\n` +
                       `✅ ייעוץ VIP חינם\n` +
                       `✅ יחס מועדף\n` +
                       `✅ תיאום מהיר\n\n` +
                       `💎 אני מעוניין/ת לנצל את ההצעה המיוחדת הזו!\n\n` +
                       `📱 אנא התקשרו לתיאום הייעוץ VIP`;
        
        const whatsappUrl = `https://wa.me/972507773443?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        this.trackConversion('vip_offer');
        
        if (window.MedicalTLVApp) {
            window.MedicalTLVApp.showNotification('הצעת VIP נשלחה! נתקשר תוך 5 דקות', 'success');
        }
    },
    
    // Enhanced response system with smart suggestions
    generateSmartResponse(intent, message) {
        const responses = {
            'implants': {
                text: '🦷 השתלות שיניים הן הפתרון הטוב ביותר לשיניים חסרות!',
                details: 'ההשתלות שלנו:\n✅ טיטניום איכותי\n✅ טכנולוגיה דיגיטלית\n✅ ללא כאב\n✅ תוצאות לכל החיים\n\n💰 מחיר: 3,500₪ לשן\n📅 תהליך: 3-6 חודשים',
                action: 'קבע ייעוץ חינם השתלות'
            },
            'whitening': {
                text: '✨ הלבנת שיניים מקצועית תיתן לכם חיוך זוהר!',
                details: 'הלבנה מתקדמת:\n✅ תוצאות מיידיות\n✅ בטוח לחלוטין\n✅ עד 8 גוונים בהירים יותר\n✅ ללא רגישות\n\n💰 מחיר: 1,200₪\n⏱️ משך: שעה אחת',
                action: 'קבע ייעוץ חינם הלבנה'
            },
            'orthodontics': {
                text: '🎯 יישור שיניים ישנה את החיוך שלכם לחלוטין!',
                details: 'יישור מתקדם:\n✅ מכשירים שקופים\n✅ נוח ובלתי נראה\n✅ תוצאות מושלמות\n✅ מעקב דיגיטלי\n\n💰 מחיר: מ-8,000₪\n📅 תהליך: 12-24 חודשים',
                action: 'קבע ייעוץ חינם יישור'
            },
            'payment_interest': {
                text: '💳 אני מזמינה אותך לייעוץ אישי חינם לקבלת הצעת מחיר מדויקת!',
                details: 'אפשרויות תשלום:\n✅ עד 60 תשלומים\n✅ ללא ריבית עד 36 חודשים\n✅ כל כרטיסי האשראי\n✅ תשלום מוקדם ללא קנס\n\n💡 השתמשו במחשבון באתר!',
                action: 'קבע ייעוץ חינם'
            },
            'urgent': {
                text: '🚨 אני מבין שיש לכם מצב דחוף!',
                details: 'ד"ר יבגני זמין 24/7 למקרי חירום:\n✅ מענה מיידי\n✅ טיפול דחוף\n✅ הקלה על כאבים\n✅ פתרון זמני עד לטיפול מלא',
                action: 'התקשר עכשיו'
            }
        };
        
        return responses[intent] || {
            text: 'אני כאן לעזור! איך אוכל לסייע לכם?',
            details: 'אני יכול לעזור עם:\n✅ מידע על טיפולים\n✅ מחירים ותשלומים\n✅ קביעת תורים\n✅ שאלות כלליות',
            action: 'בחר נושא'
        };
    },
    
    // Initialize when DOM is loaded
    init() {
        this.setupEventListeners();
        this.loadConversationHistory();
        console.log('🤖 Medical TLV Chatbot initialized');
    },
    
    // Setup event listeners
    setupEventListeners() {
        const chatToggle = document.getElementById('chatToggle');
        const chatInput = document.getElementById('chatInput');
        
        if (chatToggle) {
            chatToggle.addEventListener('click', () => {
                this.toggleChat();
            });
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }
    },
    
    // Toggle chat window
    toggleChat() {
        const chatWindow = document.getElementById('chatWindow');
        const chatToggle = document.getElementById('chatToggle');
        
        this.isOpen = !this.isOpen;
        
        if (chatWindow) {
            if (this.isOpen) {
                chatWindow.classList.remove('opacity-0', 'invisible');
                chatWindow.classList.add('opacity-100', 'visible');
                chatToggle.classList.remove('animate-pulse');
                
                // Focus on input
                setTimeout(() => {
                    document.getElementById('chatInput')?.focus();
                }, 300);
                
                // Send welcome message if first time
                if (this.conversationHistory.length === 0) {
                    this.addBotMessage('שלום! 👋 אני עוזר Medical TLV הדיגיטלי. איך אוכל לעזור לך היום?');
                }
            } else {
                chatWindow.classList.add('opacity-0', 'invisible');
                chatWindow.classList.remove('opacity-100', 'visible');
                chatToggle.classList.add('animate-pulse');
            }
        }
    },
    
    // Send message
    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message
        this.addUserMessage(message);
        
        // Clear input
        input.value = '';
        
        // Process message and get response
        setTimeout(() => {
            this.processMessage(message);
        }, 500);
    },
    
    // Send quick message
    sendQuickMessage(message) {
        this.addUserMessage(message);
        setTimeout(() => {
            this.processMessage(message);
        }, 500);
    },
    
    // Process incoming message
    processMessage(message) {
        const lowerMessage = message.toLowerCase().trim();
        
        // Find best response
        let response = this.findBestResponse(lowerMessage);
        
        // Add to conversation history
        this.conversationHistory.push({
            user: message,
            bot: response,
            timestamp: new Date()
        });
        
        // Add bot response
        this.addBotMessage(response);
        
        // Add follow-up actions if needed
        this.addFollowUpActions(lowerMessage);
        
        // Save conversation
        this.saveConversationHistory();
    },
    
    // Find best response using AI-like matching
    findBestResponse(message) {
        // Exact matches first
        for (const [key, value] of Object.entries(this.responses)) {
            if (message.includes(key)) {
                return value;
            }
        }
        
        // Fuzzy matching for common variations
        const variations = {
            'כאב': ['כואב', 'כאבים', 'כואבת', 'צער'],
            'תור': ['תורים', 'פגישה', 'פגישות', 'לקבוע'],
            'מחיר': ['מחירים', 'עלות', 'כמה עולה', 'כסף'],
            'השתלה': ['השתלות', 'השתלת'],
            'הלבנה': ['הלבנת', 'להלבין'],
            'יישור': ['יישר', 'לייש', 'ליישר'],
            'שעות': ['שעה', 'פתוח', 'סגור', 'זמני']
        };
        
        for (const [key, variants] of Object.entries(variations)) {
            if (variants.some(variant => message.includes(variant)) && this.responses[key]) {
                return this.responses[key];
            }
        }
        
        // Context-aware responses
        if (message.includes('שלום') || message.includes('היי') || message.includes('בוקר') || message.includes('ערב')) {
            return this.responses['שלום'];
        }
        
        // Default response
        return this.responses['default'];
    },
    
    // Add follow-up actions
    addFollowUpActions(message) {
        const actions = this.quickActions[message];
        if (actions) {
            setTimeout(() => {
                this.addBotMessage(actions.followUp);
                this.addActionButtons(actions.actions);
            }, 1000);
        }
    },
    
    // Add user message to chat
    addUserMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'user-message flex justify-end mb-3';
        messageDiv.innerHTML = `
            <div class="message-content bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-lg max-w-xs break-words">
                ${this.escapeHtml(message)}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    },
    
    // Add bot message to chat
    addBotMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'bot-message flex mb-3';
        messageDiv.innerHTML = `
            <div class="message-content bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-3 rounded-lg max-w-xs break-words">
                ${this.formatMessage(message)}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Typing animation
        this.showTypingAnimation();
    },
    
    // Add action buttons
    addActionButtons(actions) {
        if (!actions || actions.length === 0) return;
        
        const chatMessages = document.getElementById('chatMessages');
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'message bot-message flex flex-wrap gap-2 justify-center my-3';
        
        actions.forEach(action => {
            const button = document.createElement('button');
            button.className = 'bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors';
            button.textContent = action;
            button.onclick = () => this.handleActionButton(action);
            buttonContainer.appendChild(button);
        });
        
        chatMessages.appendChild(buttonContainer);
        this.scrollToBottom();
    },
    
    // Handle action button clicks
    handleActionButton(action) {
        if (action.includes('קבע ייעוץ חינם')) {
            const treatment = action.replace('קבע ייעוץ חינם ', '');
            const treatmentMap = {
                'השתלות': { name: 'השתלות שיניים', price: 3500 },
                'הלבנה': { name: 'הלבנת שיניים', price: 1200 },
                'יישור': { name: 'יישור שיניים', price: 8000 }
            };
            
            const treatmentData = treatmentMap[treatment];
            if (treatmentData && window.openAppointmentModal) {
                window.openAppointmentModal(treatmentData.name, treatmentData.price);
            }
        } else if (action === 'התקשר עכשיו') {
            this.sendUrgentWhatsApp();
        } else if (action === 'קבע ייעוץ חינם') {
            if (window.openAppointmentModal) {
                window.openAppointmentModal('בחר טיפול', 0);
            }
        }
        
        // Track action
        this.trackUserInterest('action_' + action.toLowerCase().replace(/\s+/g, '_'));
    },
    
    // Enhanced user engagement tracking
    trackUserEngagement() {
        const engagement = JSON.parse(localStorage.getItem('medicaltlv_engagement') || '{}');
        const sessionId = this.sessionId;
        
        if (!engagement[sessionId]) {
            engagement[sessionId] = {
                startTime: Date.now(),
                pageViews: 0,
                calculatorUsage: 0,
                chatInteractions: 0,
                timeSpent: 0,
                interests: [],
                lastActivity: Date.now()
            };
        }
        
        engagement[sessionId].pageViews++;
        engagement[sessionId].lastActivity = Date.now();
        
        localStorage.setItem('medicaltlv_engagement', JSON.stringify(engagement));
        
        // Check for high engagement users
        this.checkHighEngagement(engagement[sessionId]);
    },
    
    // Check for high engagement users
    checkHighEngagement(userSession) {
        const timeSpent = Date.now() - userSession.startTime;
        const isHighEngagement = (
            timeSpent > 5 * 60 * 1000 || // 5 minutes on site
            userSession.calculatorUsage > 2 || // Used calculator multiple times
            userSession.chatInteractions > 5 // Active chat user
        );
        
        if (isHighEngagement && !localStorage.getItem('medicaltlv_vip_offer_shown')) {
            setTimeout(() => {
                this.showVIPOffer();
            }, 2000);
        }
    },
    
    // Show VIP offer for engaged users
    showVIPOffer() {
        localStorage.setItem('medicaltlv_vip_offer_shown', 'true');
        
        const vipOffer = document.createElement('div');
        vipOffer.className = 'fixed bottom-4 left-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-xl shadow-2xl z-50 max-w-sm vip-offer';
        vipOffer.innerHTML = `
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center">
                    <div class="text-2xl mr-2">👑</div>
                    <span class="font-bold">הצעה VIP מיוחדת!</span>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="text-white hover:text-gray-200">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <p class="text-sm mb-3 leading-relaxed">
                רואים שאתם רציניים! קבלו <strong>20% הנחה</strong> על כל טיפול + ייעוץ VIP חינם
            </p>
            <div class="space-y-2">
                <button onclick="MedicalTLVChatbot.sendVIPWhatsApp(); this.parentElement.parentElement.remove();" 
                        class="w-full bg-white text-purple-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors">
                    <i class="fab fa-whatsapp mr-2"></i>
                    תפסו את ההצעה!
                </button>
                <div class="text-xs text-center text-purple-200">
                    ⏰ ההצעה תפוג תוך 24 שעות
                </div>
            </div>
        `;
        
        document.body.appendChild(vipOffer);
        
        // Add animation
        setTimeout(() => {
            vipOffer.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto-remove after 20 seconds
        setTimeout(() => {
            if (document.body.contains(vipOffer)) {
                vipOffer.style.transform = 'translateX(-100%)';
                setTimeout(() => vipOffer.remove(), 300);
            }
        }, 20000);
    },
    
    // Send VIP WhatsApp message
    sendVIPWhatsApp() {
        const now = new Date();
        const timeText = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const message = `👑 *הצעה VIP מיוחדת - Medical TLV* 👑\n\n` +
                       `⏰ *נשלח ב:* ${timeText}\n\n` +
                       `🌟 *קיבלתי הצעה VIP באתר:*\n` +
                       `✅ 20% הנחה על כל טיפול\n` +
                       `✅ ייעוץ VIP חינם\n` +
                       `✅ יחס מועדף\n` +
                       `✅ תיאום מהיר\n\n` +
                       `💎 אני מעוניין/ת לנצל את ההצעה המיוחדת הזו!\n\n` +
                       `📱 אנא התקשרו לתיאום הייעוץ VIP`;
        
        const whatsappUrl = `https://wa.me/972507773443?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        this.trackConversion('vip_offer');
        
        if (window.MedicalTLVApp) {
            window.MedicalTLVApp.showNotification('הצעת VIP נשלחה! נתקשר תוך 5 דקות', 'success');
        }
    },
    
    // Send special offer WhatsApp
    sendSpecialOfferWhatsApp() {
        const now = new Date();
        const timeText = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const message = `🏆 *הצעה מיוחדת זכייה - Medical TLV* 🏆\n\n` +
                       `⏰ *נשלח ב:* ${timeText}\n\n` +
                       `🎉 *זכיתי בהצעה מיוחדת באתר!*\n` +
                       `💰 25% הנחה על הטיפול הראשון\n` +
                       `⏱️ תוקף ההצעה: 5 דקות בלבד\n\n` +
                       `🎯 *אני מעוניין/ת ב:*\n` +
                       `• ניצול ההצעה המיוחדת\n` +
                       `• תיאום מועד מיידי\n` +
                       `• הסבר על הטיפולים\n\n` +
                       `🚀 *אני זמין/ה עכשיו לשיחה!*`;
        
        const whatsappUrl = `https://wa.me/972507773443?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        this.trackConversion('special_offer');
        
        if (window.MedicalTLVApp) {
            window.MedicalTLVApp.showNotification('הצעה נשלחה! נחזור תוך 2 דקות', 'success');
        }
    },
    
    // Enhanced response system with smart suggestions
    generateSmartResponse(intent, message) {
        const responses = {
            'implants': {
                text: '🦷 השתלות שיניים הן הפתרון הטוב ביותר לשיניים חסרות!',
                details: 'ההשתלות שלנו:\n✅ טיטניום איכותי\n✅ טכנולוגיה דיגיטלית\n✅ ללא כאב\n✅ תוצאות לכל החיים\n\n💰 מחיר: 3,500₪ לשן\n📅 תהליך: 3-6 חודשים',
                action: 'קבע ייעוץ חינם השתלות'
            },
            'whitening': {
                text: '✨ הלבנת שיניים מקצועית תיתן לכם חיוך זוהר!',
                details: 'הלבנה מתקדמת:\n✅ תוצאות מיידיות\n✅ בטוח לחלוטין\n✅ עד 8 גוונים בהירים יותר\n✅ ללא רגישות\n\n💰 מחיר: 1,200₪\n⏱️ משך: שעה אחת',
                action: 'קבע ייעוץ חינם הלבנה'
            },
            'orthodontics': {
                text: '🎯 יישור שיניים ישנה את החיוך שלכם לחלוטין!',
                details: 'יישור מתקדם:\n✅ מכשירים שקופים\n✅ נוח ובלתי נראה\n✅ תוצאות מושלמות\n✅ מעקב דיגיטלי\n\n💰 מחיר: מ-8,000₪\n📅 תהליך: 12-24 חודשים',
                action: 'קבע ייעוץ חינם יישור'
            },
            'payment_interest': {
                text: '💳 אני מזמינה אותך לייעוץ אישי חינם לקבלת הצעת מחיר מדויקת!',
                details: 'אפשרויות תשלום:\n✅ עד 60 תשלומים\n✅ ללא ריבית עד 36 חודשים\n✅ כל כרטיסי האשראי\n✅ תשלום מוקדם ללא קנס\n\n💡 השתמשו במחשבון באתר!',
                action: 'קבע ייעוץ חינם'
            },
            'urgent': {
                text: '🚨 אני מבין שיש לכם מצב דחוף!',
                details: 'ד"ר יבגני זמין 24/7 למקרי חירום:\n✅ מענה מיידי\n✅ טיפול דחוף\n✅ הקלה על כאבים\n✅ פתרון זמני עד לטיפול מלא',
                action: 'התקשר עכשיו'
            }
        };
        
        return responses[intent] || {
            text: 'אני כאן לעזור! איך אוכל לסייע לכם?',
            details: 'אני יכול לעזור עם:\n✅ מידע על טיפולים\n✅ מחירים ותשלומים\n✅ קביעת תורים\n✅ שאלות כלליות',
            action: 'בחר נושא'
        };
    },
    
    // Load conversation history
    loadConversationHistory() {
        const saved = localStorage.getItem('medicaltlv_chat_history');
        if (saved) {
            this.conversationHistory = JSON.parse(saved);
            
            // Restore recent messages (last 10)
            const recentMessages = this.conversationHistory.slice(-5);
            recentMessages.forEach(msg => {
                this.addUserMessage(msg.user);
                this.addBotMessage(msg.bot);
            });
        }
    },

    // Save conversation history
    saveConversationHistory() {
        // Keep only last 50 messages to prevent storage overflow
        if (this.conversationHistory.length > 50) {
            this.conversationHistory = this.conversationHistory.slice(-50);
        }
        
        localStorage.setItem('medicaltlv_chat_history', JSON.stringify(this.conversationHistory));
    },
    
    // Close chatbot
    close() {
        if (this.isOpen) {
            this.toggleChat();
        }
    },
    
    // Enhanced user intent detection with automatic WhatsApp integration
    detectUserIntent(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for payment-related intent
        if (this.containsKeywords(lowerMessage, ['תשלומים', 'מחיר', 'עלות', 'כמה זה עולה', 'מחשבון'])) {
            this.trackUserInterest('payment_inquiry');
            return 'payment_interest';
        }
        
        // Check for specific treatment interest
        const treatments = {
            'implants': ['השתלות', 'השתלה', 'שן חסרה', 'שיניים חסרות'],
            'whitening': ['הלבנה', 'הלבנת שיניים', 'להלבין', 'שיניים לבנות'],
            'orthodontics': ['יישור', 'גשושית', 'שיניים עקומות', 'בריכות'],
            'crowns': ['כתר', 'כתרים', 'עטרה', 'עטרות'],
            'root_canal': ['שורש', 'טיפול שורש', 'כאב שן']
        };
        
        for (const [treatment, keywords] of Object.entries(treatments)) {
            if (this.containsKeywords(lowerMessage, keywords)) {
                this.trackUserInterest(treatment);
                return treatment;
            }
        }
        
        // Check for urgency
        if (this.containsKeywords(lowerMessage, ['דחוף', 'כאב', 'חירום', 'מיידי', 'היום'])) {
            this.triggerUrgentResponse();
            return 'urgent';
        }
        
        // Check for appointment interest
        if (this.containsKeywords(lowerMessage, ['תור', 'פגישה', 'לקבוע', 'להיפגש'])) {
            this.trackUserInterest('appointment_request');
            return 'appointment';
        }
        
        return 'general';
    },
    
    // Track user interest for lead generation
    trackUserInterest(interestType) {
        const interests = JSON.parse(localStorage.getItem('medicaltlv_user_interests') || '[]');
        const timestamp = Date.now();
        
        interests.push({
            timestamp,
            type: interestType,
            sessionId: this.sessionId,
            conversationLength: this.conversationHistory.length
        });
        
        localStorage.setItem('medicaltlv_user_interests', JSON.stringify(interests));
        
        // Trigger automatic WhatsApp after showing interest in multiple treatments
        this.checkForLeadGeneration();
    },
    
    // Check if user qualifies for automatic lead generation
    checkForLeadGeneration() {
        const interests = JSON.parse(localStorage.getItem('medicaltlv_user_interests') || '[]');
        const recentInterests = interests.filter(interest => 
            Date.now() - interest.timestamp < 10 * 60 * 1000 // Last 10 minutes
        );
        
        const uniqueTypes = [...new Set(recentInterests.map(i => i.type))];
        
        // If user showed interest in 2+ different things, trigger lead generation
        if (uniqueTypes.length >= 2 && !localStorage.getItem('medicaltlv_lead_generated')) {
            setTimeout(() => {
                this.triggerLeadGeneration(uniqueTypes);
            }, 3000); // Wait 3 seconds
        }
    },
    
    // Trigger automatic lead generation
    triggerLeadGeneration(interests) {
        localStorage.setItem('medicaltlv_lead_generated', 'true');
        
        // Show in-chat offer
        this.addMessage(
            '🎯 רואה שאתה מעוניין במספר טיפולים! 💡\n\n' +
            'במקום להמשיך לכתוב כאן, מה דעתך שד"ר יבגני יתקשר אליך לייעוץ אישי וחינמי?\n\n' +
            '✅ ייעוץ מקצועי מיידי\n' +
            '✅ תוכנית טיפול מותאמת\n' +
            '✅ מחירים מיוחדים\n' +
            '✅ תיאום תור מהיר',
            'bot'
        );
        
        // Add WhatsApp button to chat
        setTimeout(() => {
            this.addWhatsAppButton();
        }, 2000);
        
        // Also show popup notification
        this.showLeadGenerationPopup(interests);
    },
    
    // Add WhatsApp button to chat
    addWhatsAppButton() {
        const chatMessages = document.getElementById('chatMessages');
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'message bot-message text-center my-4';
        buttonContainer.innerHTML = `
            <button onclick="MedicalTLVChatbot.sendLeadWhatsApp()" class="enhanced-whatsapp-btn w-full max-w-xs mx-auto">
                <i class="fab fa-whatsapp mr-2"></i>
                📞 בקש ייעוץ חינם עכשיו
            </button>
        `;
        
        chatMessages.appendChild(buttonContainer);
        this.scrollToBottom();
    },
    
    // Show lead generation popup
    showLeadGenerationPopup(interests) {
        const popup = document.createElement('div');
        popup.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        popup.innerHTML = `
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md mx-auto text-center shadow-2xl border border-gray-200 dark:border-gray-700">
                <div class="text-6xl mb-4">🎯</div>
                <h3 class="text-2xl font-bold mb-3 text-gray-800 dark:text-white">
                    רואים שאתם רציניים! 👨‍⚕️
                </h3>
                <p class="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    במקום לחכות, בואו ד"ר יבגני יתקשר אליכם עכשיו לייעוץ חינם ומחירים מיוחדים
                </p>
                <div class="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mb-4">
                    <div class="text-sm text-blue-600 dark:text-blue-400 font-medium">
                        💡 מעוניינים ב: ${this.formatInterests(interests)}
                    </div>
                </div>
                <div class="space-y-3">
                    <button onclick="MedicalTLVChatbot.sendLeadWhatsApp(); this.parentElement.parentElement.parentElement.remove();" 
                            class="enhanced-whatsapp-btn w-full">
                        <i class="fab fa-whatsapp mr-2"></i>
                        בקש ייעוץ מיידי
                    </button>
                    <button onclick="this.parentElement.parentElement.parentElement.remove();" 
                            class="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                        אולי אחר כך
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(popup);
        
        // Auto-remove after 15 seconds
        setTimeout(() => {
            if (document.body.contains(popup)) {
                popup.remove();
            }
        }, 15000);
    },
    
    // Format interests for display
    formatInterests(interests) {
        const interestNames = {
            'implants': 'השתלות שיניים',
            'whitening': 'הלבנת שיניים',
            'orthodontics': 'יישור שיניים',
            'crowns': 'כתרים ועטרות',
            'root_canal': 'טיפולי שורש',
            'payment_inquiry': 'מחירים ותשלומים',
            'appointment_request': 'קביעת תור'
        };
        
        return interests.map(interest => interestNames[interest] || interest).join(', ');
    },
    
    // Send lead generation WhatsApp
    sendLeadWhatsApp() {
        const interests = JSON.parse(localStorage.getItem('medicaltlv_user_interests') || '[]');
        const recentInterests = interests.filter(interest => 
            Date.now() - interest.timestamp < 10 * 60 * 1000
        );
        const uniqueTypes = [...new Set(recentInterests.map(i => i.type))];
        
        const now = new Date();
        const timeText = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const message = `🦷 *בקשת ייעוץ מיידי - Medical TLV*\n\n` +
                       `⏰ *נשלח ב:* ${timeText}\n\n` +
                       `🎯 *מעוניין/ת ב:*\n${this.formatInterests(uniqueTypes)}\n\n` +
                       `💡 *דרך הצ'אט באתר הבעתי עניין בטיפולים השונים*\n\n` +
                       `📞 *בקשה:*\n` +
                       `• ייעוץ טלפוני חינם\n` +
                       `• הסבר מפורט על הטיפולים\n` +
                       `• מחירים מיוחדים\n` +
                       `• תיאום תור במידת הצורך\n\n` +
                       `🚀 *אני זמין/ה לשיחה עכשיו!*`;
        
        const whatsappUrl = `https://wa.me/972507773443?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        // Track the lead
        this.trackConversion('whatsapp_lead');
        
        // Show success message
        if (window.MedicalTLVApp) {
            window.MedicalTLVApp.showNotification('בקשה נשלחה! ד"ר יבגני יתקשר תוך 10 דקות', 'success');
        }
    },
    
    // Trigger urgent response
    triggerUrgentResponse() {
        // Immediately show urgent WhatsApp option
        setTimeout(() => {
            this.addMessage(
                '🚨 *מצב חירום!* 🚨\n\n' +
                'אני רואה שיש לך בעיה דחופה. ד"ר יבגני זמין גם מחוץ לשעות הפעילות למקרי חירום.\n\n' +
                'לחץ כאן לשיחה מיידית ↓',
                'bot'
            );
            
            setTimeout(() => {
                this.addUrgentWhatsAppButton();
            }, 1000);
        }, 500);
    },
    
    // Add urgent WhatsApp button
    addUrgentWhatsAppButton() {
        const chatMessages = document.getElementById('chatMessages');
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'message bot-message text-center my-4';
        buttonContainer.innerHTML = `
            <button onclick="MedicalTLVChatbot.sendUrgentWhatsApp()" 
                    class="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg animate-pulse w-full max-w-xs mx-auto flex items-center justify-center">
                <i class="fas fa-phone mr-2"></i>
                🚨 חירום - צור קשר עכשיו
            </button>
        `;
        
        chatMessages.appendChild(buttonContainer);
        this.scrollToBottom();
    },
    
    // Send urgent WhatsApp
    sendUrgentWhatsApp() {
        const now = new Date();
        const timeText = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const message = `🚨 *חירום - Medical TLV* 🚨\n\n` +
                       `⏰ ${timeText} - מצב דחוף!\n\n` +
                       `🆘 יש לי בעיה דחופה בשיניים שדורשת טיפול מיידי.\n\n` +
                       `📱 אני זמין/ה לשיחה עכשיו.\n\n` +
                       `🙏 אנא התקשרו בהקדם האפשרי!`;
        
        const whatsappUrl = `https://wa.me/972507773443?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        
        // Track urgent request
        this.trackConversion('urgent_request');
    },
    
    // Track conversions for analytics
    trackConversion(type) {
        const conversions = JSON.parse(localStorage.getItem('medicaltlv_conversions') || '[]');
        conversions.push({
            timestamp: Date.now(),
            type,
            sessionId: this.sessionId,
            conversationLength: this.conversationHistory.length
        });
        
        localStorage.setItem('medicaltlv_conversions', JSON.stringify(conversions));
    },
    
    // Check if keywords exist in message
    containsKeywords(message, keywords) {
        return keywords.some(keyword => message.includes(keyword));
    }
};

// Global functions
function openChatbot() {
    if (!MedicalTLVChatbot.isOpen) {
        MedicalTLVChatbot.toggleChat();
    }
}

function closeChatbot() {
    MedicalTLVChatbot.close();
}

function sendMessage() {
    MedicalTLVChatbot.sendMessage();
}

function sendQuickMessage(message) {
    MedicalTLVChatbot.sendQuickMessage(message);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    MedicalTLVChatbot.init();
});

// Export for other modules
window.MedicalTLVChatbot = MedicalTLVChatbot;
