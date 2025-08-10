// Medical TLV Admin Panel - Advanced Management System
// Version: 2.0.0

const MedicalTLVAdmin = {
    isAuthenticated: false,
    currentTab: 'general',
    settings: {},
    
    // Admin credentials (in production, this should be server-side)
    credentials: {
        admin: { username: 'admin', password: 'medicaltlv2024', role: 'admin' },
        user: { username: 'user', password: 'user123', role: 'user' }
    },
    
    // Initialize admin panel
    init() {
        this.checkAuthentication();
        this.setupEventListeners();
        this.loadSettings();
    },
    
    // Check if user is authenticated
    checkAuthentication() {
        const session = localStorage.getItem('medicaltlv_admin_session');
        if (session) {
            const sessionData = JSON.parse(session);
            if (this.isValidSession(sessionData)) {
                this.isAuthenticated = true;
                this.showAdminButton();
            }
        }
    },
    
    // Validate session
    isValidSession(sessionData) {
        const now = new Date().getTime();
        const sessionTime = new Date(sessionData.timestamp).getTime();
        const hoursPassed = (now - sessionTime) / (1000 * 60 * 60);
        
        return hoursPassed < 24; // Session valid for 24 hours
    },
    
    // Setup event listeners
    setupEventListeners() {
        // Admin panel button (will be created dynamically)
        document.addEventListener('click', (e) => {
            if (e.target.id === 'adminPanelBtn') {
                this.openPanel();
            }
        });
        
        // Admin tabs
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('admin-tab')) {
                this.switchTab(e.target.dataset.tab);
            }
        });
    },
    
    // Show admin button
    showAdminButton() {
        let adminBtn = document.getElementById('adminPanelBtn');
        if (!adminBtn) {
            adminBtn = document.createElement('button');
            adminBtn.id = 'adminPanelBtn';
            adminBtn.className = 'fixed top-20 left-4 z-40 px-4 py-2 bg-red-500 text-white rounded-lg shadow-lg hover:bg-red-600 transition-colors';
            adminBtn.innerHTML = '<i class="fas fa-cog mr-2"></i>פאנל ניהול';
            document.body.appendChild(adminBtn);
        }
        adminBtn.classList.remove('hidden');
    },
    
    // Login function
    login(username, password) {
        const user = Object.values(this.credentials).find(
            cred => cred.username === username && cred.password === password
        );
        
        if (user) {
            this.isAuthenticated = true;
            const sessionData = {
                username: user.username,
                role: user.role,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('medicaltlv_admin_session', JSON.stringify(sessionData));
            
            if (user.role === 'admin') {
                this.showAdminButton();
                this.showNotification('התחברת בהצלחה כמנהל', 'success');
            } else {
                this.showNotification('התחברת בהצלחה כמשתמש רגיל', 'success');
            }
            
            return true;
        }
        
        this.showNotification('שם משתמש או סיסמא שגויים', 'error');
        return false;
    },
    
    // Logout function
    logout() {
        this.isAuthenticated = false;
        localStorage.removeItem('medicaltlv_admin_session');
        
        const adminBtn = document.getElementById('adminPanelBtn');
        if (adminBtn) {
            adminBtn.classList.add('hidden');
        }
        
        this.showNotification('התנתקת בהצלחה', 'success');
    },
    
    // Open admin panel
    openPanel() {
        if (!this.isAuthenticated) {
            this.showLoginModal();
            return;
        }
        
        this.createAdminPanel();
        this.showPanel();
    },
    
    // Show login modal
    showLoginModal() {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.id = 'loginModal';
        modal.innerHTML = `
            <div class="modal-content glass-card max-w-md">
                <div class="modal-header">
                    <h2 class="text-2xl font-bold mb-4">התחברות למערכת</h2>
                    <button class="modal-close" onclick="document.getElementById('loginModal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <form id="loginForm" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium mb-2">שם משתמש</label>
                        <input type="text" id="loginUsername" class="form-input" required>
                        <small class="text-gray-500">admin / user</small>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium mb-2">סיסמא</label>
                        <input type="password" id="loginPassword" class="form-input" required>
                        <small class="text-gray-500">medicaltlv2024 / user123</small>
                    </div>
                    
                    <button type="submit" class="w-full btn-primary">
                        <i class="fas fa-sign-in-alt mr-2"></i>
                        התחבר
                    </button>
                </form>
                
                <div class="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p class="text-sm text-blue-600 dark:text-blue-400">
                        <i class="fas fa-info-circle mr-1"></i>
                        נתוני הדגמה: admin/medicaltlv2024 או user/user123
                    </p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Handle login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            
            if (this.login(username, password)) {
                modal.remove();
                if (this.isAuthenticated) {
                    this.openPanel();
                }
            }
        });
    },
    
    // Create admin panel
    createAdminPanel() {
        let panel = document.getElementById('adminPanel');
        if (!panel) {
            panel = document.createElement('div');
            panel.id = 'adminPanel';
            panel.className = 'admin-panel';
            document.body.appendChild(panel);
        }
        
        panel.innerHTML = `
            <div class="admin-content">
                <div class="modal-header">
                    <h2 class="text-3xl font-bold mb-4 text-red-600">
                        <i class="fas fa-shield-alt mr-2"></i>
                        פאנל ניהול Medical TLV
                    </h2>
                    <button class="modal-close" onclick="MedicalTLVAdmin.closePanel()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <div id="adminTabs" class="mb-6">
                    <div class="flex space-x-4 border-b overflow-x-auto">
                        <button class="admin-tab active" data-tab="general">
                            <i class="fas fa-home mr-1"></i>כללי
                        </button>
                        <button class="admin-tab" data-tab="content">
                            <i class="fas fa-edit mr-1"></i>תוכן
                        </button>
                        <button class="admin-tab" data-tab="team">
                            <i class="fas fa-users mr-1"></i>צוות
                        </button>
                        <button class="admin-tab" data-tab="gallery">
                            <i class="fas fa-images mr-1"></i>גלריה
                        </button>
                        <button class="admin-tab" data-tab="settings">
                            <i class="fas fa-cog mr-1"></i>הגדרות
                        </button>
                        <button class="admin-tab" data-tab="analytics">
                            <i class="fas fa-chart-bar mr-1"></i>דוחות
                        </button>
                        <button class="admin-tab" data-tab="leads">
                            <i class="fas fa-file-invoice mr-1"></i>לידים
                        </button>
                    </div>
                </div>

                <div id="adminContent">
                    ${this.generateTabContent(this.currentTab)}
                </div>
                
                <div class="mt-6 flex justify-between">
                    <button class="btn-secondary" onclick="MedicalTLVAdmin.logout()">
                        <i class="fas fa-sign-out-alt mr-2"></i>
                        התנתק
                    </button>
                    <button class="btn-primary" onclick="MedicalTLVAdmin.saveAllSettings()">
                        <i class="fas fa-save mr-2"></i>
                        שמור הכל
                    </button>
                </div>
            </div>
        `;
    },
    
    // Switch between tabs
    switchTab(tabName) {
        this.currentTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // Update content
        document.getElementById('adminContent').innerHTML = this.generateTabContent(tabName);
    },
    
    // Generate tab content
    generateTabContent(tab) {
        switch (tab) {
            case 'general':
                return this.generateGeneralTab();
            case 'leads':
                return this.generateLeadsTab();
            case 'content':
                return this.generateContentTab();
            case 'team':
                return this.generateTeamTab();
            case 'gallery':
                return this.generateGalleryTab();
            case 'settings':
                return this.generateSettingsTab();
            case 'analytics':
                return this.generateAnalyticsTab();
            case 'leads':
                return this.generateLeadsTab();
            default:
                return '<p>תוכן לא זמין</p>';
        }
    },
    
    // Generate general tab
    generateGeneralTab() {
        return `
            <div class="space-y-6">
                <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-blue-600">
                        <i class="fas fa-info-circle mr-2"></i>
                        מידע כללי על המרפאה
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">שם המרפאה</label>
                            <input type="text" class="form-input" value="${this.settings.clinicName || 'Medical TLV'}" 
                                   onchange="MedicalTLVAdmin.updateSetting('clinicName', this.value)">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">מספר טלפון</label>
                            <input type="tel" class="form-input" value="${this.settings.phoneNumber || '0507773443'}" 
                                   onchange="MedicalTLVAdmin.updateSetting('phoneNumber', this.value)">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">אימייל</label>
                            <input type="email" class="form-input" value="${this.settings.email || 'medicaltlv770@gmail.com'}" 
                                   onchange="MedicalTLVAdmin.updateSetting('email', this.value)">
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">כתובת</label>
                            <input type="text" class="form-input" value="${this.settings.address || 'רחוב הרצל 123, תל אביב'}" 
                                   onchange="MedicalTLVAdmin.updateSetting('address', this.value)">
                        </div>
                    </div>
                </div>
                
                <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-green-600">
                        <i class="fas fa-clock mr-2"></i>
                        שעות פתיחה
                    </h3>
                    <div class="space-y-3">
                        <div class="flex justify-between items-center">
                            <span>ראשון - חמישי</span>
                            <input type="text" class="form-input w-32" value="08:00 - 19:00">
                        </div>
                        <div class="flex justify-between items-center">
                            <span>שישי</span>
                            <input type="text" class="form-input w-32" value="08:00 - 14:00">
                        </div>
                        <div class="flex justify-between items-center">
                            <span>שבת</span>
                            <select class="form-input w-32">
                                <option>סגור</option>
                                <option>פתוח</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-yellow-600">
                        <i class="fas fa-chart-line mr-2"></i>
                        סטטיסטיקות מהירות
                    </h3>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div class="text-center">
                            <div class="text-3xl font-bold text-blue-600">1,247</div>
                            <div class="text-sm text-gray-600">מטופלים השנה</div>
                        </div>
                        <div class="text-center">
                            <div class="text-3xl font-bold text-green-600">94%</div>
                            <div class="text-sm text-gray-600">שביעות רצון</div>
                        </div>
                        <div class="text-center">
                            <div class="text-3xl font-bold text-purple-600">342</div>
                            <div class="text-sm text-gray-600">השתלות השנה</div>
                        </div>
                        <div class="text-center">
                            <div class="text-3xl font-bold text-red-600">12</div>
                            <div class="text-sm text-gray-600">פניות ממתינות</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Generate content tab
    generateContentTab() {
        return `
            <div class="space-y-6">
                <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-purple-600">
                        <i class="fas fa-edit mr-2"></i>
                        עריכת תוכן אתר
                    </h3>
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">כותרת ראשית</label>
                            <input type="text" class="form-input" value="Medical TLV - מרפאת שיניים יוקרתית">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">תיאור המרפאה</label>
                            <textarea class="form-input" rows="3">מרפאת שיניים יוקרתית עם טכנולוגיות מתקדמות</textarea>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">הודעת קבלת פנים</label>
                            <textarea class="form-input" rows="3">ברוכים הבאים ל-Medical TLV! אנחנו כאן לשירותכם</textarea>
                        </div>
                    </div>
                </div>
                
                <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-blue-600">
                        <i class="fas fa-cog mr-2"></i>
                        הגדרות צ'אט בוט
                    </h3>
                    
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <span>צ'אט בוט פעיל</span>
                            <label class="switch">
                                <input type="checkbox" checked>
                                <span class="slider"></span>
                            </label>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">הודעת קבלת פנים בוט</label>
                            <textarea class="form-input" rows="2">שלום! אני עוזר Medical TLV הדיגיטלי. איך אוכל לעזור לך היום?</textarea>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">הודעה למקרה של אי הבנה</label>
                            <textarea class="form-input" rows="2">מצטער, לא הבנתי. בואו נחבר אותך לצוות המקצועי שלנו</textarea>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Generate team tab
    generateTeamTab() {
        return `
            <div class="space-y-6">
                <div class="flex justify-between items-center">
                    <h3 class="text-xl font-bold text-blue-600">
                        <i class="fas fa-users mr-2"></i>
                        ניהול צוות רפואי
                    </h3>
                    <button class="btn-primary" onclick="MedicalTLVAdmin.addTeamMember()">
                        <i class="fas fa-plus mr-2"></i>
                        הוסף חבר צוות
                    </button>
                </div>
                
                <div class="grid gap-4">
                    <div class="bg-white dark:bg-gray-800 p-4 rounded-lg border">
                        <div class="flex items-center space-x-4">
                            <img src="https://medicalsmile.co.il/wp-content/uploads/2025/03/106.jpg" 
                                 alt="ד'ר יבגני" class="w-16 h-16 rounded-full object-cover">
                            <div class="flex-1">
                                <input type="text" class="form-input mb-2" value="ד&quot;ר יבגני">
                                <input type="text" class="form-input mb-2" value="מנהל רפואי ומומחה השתלות">
                                <textarea class="form-input" rows="2">מומחה מוביל בהשתלות שיניים וטכנולוגיות דיגיטליות</textarea>
                            </div>
                            <div class="flex flex-col space-y-2">
                                <button class="btn-secondary text-sm">עריכה</button>
                                <button class="btn-primary text-sm bg-red-500">מחיקה</button>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        `;
    },
    
    // Generate gallery tab
    generateGalleryTab() {
        return `
            <div class="space-y-6">
                <div class="flex justify-between items-center">
                    <h3 class="text-xl font-bold text-purple-600">
                        <i class="fas fa-images mr-2"></i>
                        ניהול גלריה ומדיה
                    </h3>
                    <button class="btn-primary" onclick="MedicalTLVAdmin.addMedia()">
                        <i class="fas fa-plus mr-2"></i>
                        הוסף תמונה/וידאו
                    </button>
                </div>
                
                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    <div class="relative group">
                        <img src="https://medicalsmile.co.il/wp-content/uploads/2025/03/5-1.jpg" 
                             alt="טיפול" class="w-full h-32 object-cover rounded-lg">
                        <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <button class="btn-secondary text-sm mr-2">עריכה</button>
                            <button class="btn-primary text-sm bg-red-500">מחיקה</button>
                        </div>
                    </div>
                    
                    <div class="relative group">
                        <img src="https://medicalsmile.co.il/wp-content/uploads/2025/03/1045.jpg" 
                             alt="טכנולוגיה" class="w-full h-32 object-cover rounded-lg">
                        <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <button class="btn-secondary text-sm mr-2">עריכה</button>
                            <button class="btn-primary text-sm bg-red-500">מחיקה</button>
                        </div>
                    </div>
                    
                    <div class="relative group">
                        <img src="https://medicalsmile.co.il/wp-content/uploads/2025/03/1093.jpg" 
                             alt="מרפאה" class="w-full h-32 object-cover rounded-lg">
                        <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <button class="btn-secondary text-sm mr-2">עריכה</button>
                            <button class="btn-primary text-sm bg-red-500">מחיקה</button>
                        </div>
                    </div>
                    
                    <div class="border-2 border-dashed border-gray-300 rounded-lg h-32 flex items-center justify-center cursor-pointer hover:border-blue-500 transition-colors">
                        <div class="text-center text-gray-500">
                            <i class="fas fa-plus text-2xl mb-2"></i>
                            <p class="text-sm">הוסף תמונה</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h4 class="font-bold mb-3">סרטונים</h4>
                    <div class="space-y-3">
                        <div class="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded">
                            <div>
                                <strong>ד"ר יבגני בפעולה</strong>
                                <div class="text-sm text-gray-600">https://youtu.be/yCmC3HNJFEg</div>
                            </div>
                            <div class="flex space-x-2">
                                <button class="btn-secondary text-sm">עריכה</button>
                                <button class="btn-primary text-sm bg-red-500">מחיקה</button>
                            </div>
                        </div>
                        
                        <div class="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded">
                            <div>
                                <strong>טיפולים מתקדמים</strong>
                                <div class="text-sm text-gray-600">https://youtu.be/ZvB4Uco0QFs</div>
                            </div>
                            <div class="flex space-x-2">
                                <button class="btn-secondary text-sm">עריכה</button>
                                <button class="btn-primary text-sm bg-red-500">מחיקה</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Generate settings tab
    generateSettingsTab() {
        return `
            <div class="space-y-6">
                <div class="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-red-600">
                        <i class="fas fa-shield-alt mr-2"></i>
                        הגדרות אבטחה ומשתמשים
                    </h3>
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">שינוי סיסמת אדמין</label>
                            <input type="password" class="form-input" placeholder="סיסמא חדשה">
                        </div>
                        
                        <div class="flex items-center justify-between">
                            <span>הפעלת אימות דו-שלבי</span>
                            <label class="switch">
                                <input type="checkbox">
                                <span class="slider"></span>
                            </label>
                        </div>
                        
                        <div class="flex items-center justify-between">
                            <span>רישום פעילות משתמשים</span>
                            <label class="switch">
                                <input type="checkbox" checked>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
                
                <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-green-600">
                        <i class="fas fa-envelope mr-2"></i>
                        הגדרות API ושילובים
                    </h3>
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium mb-2">Mailgun API Key</label>
                            <input type="text" class="form-input" placeholder="הכנס API Key">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">Google Calendar API</label>
                            <input type="text" class="form-input" placeholder="הכנס Calendar ID">
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">WhatsApp Business API</label>
                            <input type="text" class="form-input" placeholder="מספר WhatsApp Business">
                        </div>
                        
                        <div class="flex items-center justify-between">
                            <span>שליחת הודעות אוטומטיות</span>
                            <label class="switch">
                                <input type="checkbox" checked>
                                <span class="slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
                
                <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <h3 class="text-xl font-bold mb-4 text-yellow-600">
                        <i class="fas fa-cog mr-2"></i>
                        הגדרות כלליות
                    </h3>
                    
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <span>מצב תחזוקה</span>
                            <label class="switch">
                                <input type="checkbox">
                                <span class="slider"></span>
                            </label>
                        </div>
                        
                        <div class="flex items-center justify-between">
                            <span>הפעלת אנימציות</span>
                            <label class="switch">
                                <input type="checkbox" checked>
                                <span class="slider"></span>
                            </label>
                        </div>
                        
                        <div class="flex items-center justify-between">
                            <span>מצב לילה אוטומטי</span>
                            <label class="switch">
                                <input type="checkbox">
                                <span class="slider"></span>
                            </label>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium mb-2">שפת ברירת מחדל</label>
                            <select class="form-input">
                                <option value="he">עברית</option>
                                <option value="en">English</option>
                                <option value="ru">Русский</option>
                                <option value="ar">العربية</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Generate analytics tab
    generateAnalyticsTab() {
        return `
            <div class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
                        <div class="text-3xl font-bold text-blue-600">2,847</div>
                        <div class="text-sm text-gray-600">ביקורים החודש</div>
                        <div class="text-xs text-green-500">+12.5%</div>
                    </div>
                    
                    <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
                        <div class="text-3xl font-bold text-green-600">156</div>
                        <div class="text-sm text-gray-600">פניות חדשות</div>
                        <div class="text-xs text-green-500">+8.3%</div>
                    </div>
                    
                    <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg text-center">
                        <div class="text-3xl font-bold text-purple-600">89</div>
                        <div class="text-sm text-gray-600">תורים קבועים</div>
                        <div class="text-xs text-green-500">+15.2%</div>
                    </div>
                    
                    <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg text-center">
                        <div class="text-3xl font-bold text-yellow-600">4.8</div>
                        <div class="text-sm text-gray-600">דירוג ממוצע</div>
                        <div class="text-xs text-green-500">+0.2</div>
                    </div>
                </div>
                
                <div class="bg-white dark:bg-gray-800 p-6 rounded-lg">
                    <h3 class="text-xl font-bold mb-4">פניות אחרונות</h3>
                    <div class="space-y-3">
                        <div class="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                            <div>
                                <strong>יוסי כהן</strong> - השתלות שיניים
                                <div class="text-sm text-gray-600">0523456789</div>
                            </div>
                            <div class="text-sm text-gray-500">לפני 2 שעות</div>
                        </div>
                        
                        <div class="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                            <div>
                                <strong>שרה לוי</strong> - הלבנת שיניים
                                <div class="text-sm text-gray-600">0541234567</div>
                            </div>
                            <div class="text-sm text-gray-500">לפני 4 שעות</div>
                        </div>
                        
                        <div class="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
                            <div>
                                <strong>דוד אברהם</strong> - יישור שיניים
                                <div class="text-sm text-gray-600">0567891234</div>
                            </div>
                            <div class="text-sm text-gray-500">לפני 6 שעות</div>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white dark:bg-gray-800 p-6 rounded-lg">
                    <h3 class="text-xl font-bold mb-4">דוח חודשי</h3>
                    <div class="space-y-4">
                        <div class="flex justify-between">
                            <span>השתלות שיניים</span>
                            <span class="font-bold">23 טיפולים</span>
                        </div>
                        <div class="flex justify-between">
                            <span>הלבנות שיניים</span>
                            <span class="font-bold">45 טיפולים</span>
                        </div>
                        <div class="flex justify-between">
                            <span>יישור שיניים</span>
                            <span class="font-bold">12 טיפולים</span>
                        </div>
                        <div class="flex justify-between">
                            <span>טיפולי שורש</span>
                            <span class="font-bold">31 טיפולים</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Generate leads management tab
    generateLeadsTab() {
        const leads = JSON.parse(localStorage.getItem('medicaltlv_leads') || '[]');
        const totalLeads = leads.length;
        const todayLeads = leads.filter(lead => {
            const leadDate = new Date(lead.localTimestamp);
            const today = new Date();
            return leadDate.toDateString() === today.toDateString();
        }).length;

        return `
            <div class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
                        <div class="text-3xl font-bold text-blue-600">${totalLeads}</div>
                        <div class="text-sm text-gray-600">סך הכל לידים</div>
                    </div>
                    <div class="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
                        <div class="text-3xl font-bold text-green-600">${todayLeads}</div>
                        <div class="text-sm text-gray-600">לידים היום</div>
                    </div>
                    <div class="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg text-center">
                        <div class="text-3xl font-bold text-purple-600">
                            <a href="https://docs.google.com/spreadsheets/d/1yTzBVYBBpCyxBoS1SOpUdMXmni7rVlI-jPjyfUlioxk/edit" target="_blank" class="hover:underline">
                                📊 Google Sheets
                            </a>
                        </div>
                        <div class="text-sm text-gray-600">מעקב מלא</div>
                    </div>
                </div>

                <div class="bg-white dark:bg-gray-800 p-6 rounded-lg">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-xl font-bold">לידים אחרונים (גיבוי מקומי)</h3>
                        <button onclick="MedicalTLVAdmin.exportLeads()" class="btn-secondary text-sm">
                            <i class="fas fa-download mr-2"></i>
                            ייצא CSV
                        </button>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-sm">
                            <thead>
                                <tr class="border-b">
                                    <th class="text-right p-2">תאריך</th>
                                    <th class="text-right p-2">שם</th>
                                    <th class="text-right p-2">טלפון</th>
                                    <th class="text-right p-2">טיפול</th>
                                    <th class="text-right p-2">עדיפות</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${leads.slice(-10).reverse().map(lead => `
                                    <tr class="border-b hover:bg-gray-50 dark:hover:bg-gray-700">
                                        <td class="p-2">${new Date(lead.localTimestamp).toLocaleDateString('he-IL')}</td>
                                        <td class="p-2 font-medium">${lead.name}</td>
                                        <td class="p-2">
                                            <a href="tel:${lead.phone}" class="text-blue-600 hover:underline">
                                                ${lead.phone}
                                            </a>
                                        </td>
                                        <td class="p-2">${lead.treatment}</td>
                                        <td class="p-2">
                                            <span class="px-2 py-1 rounded text-xs ${
                                                lead.priority === 'גבוה' ? 'bg-red-100 text-red-600' :
                                                lead.priority === 'בינוני' ? 'bg-yellow-100 text-yellow-600' :
                                                'bg-green-100 text-green-600'
                                            }">
                                                ${lead.priority}
                                            </span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>

                    ${leads.length === 0 ? '<p class="text-center text-gray-500 py-8">אין לידים עדיין</p>' : ''}
                </div>

                <div class="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                    <h3 class="text-lg font-bold mb-2 text-yellow-600">
                        <i class="fas fa-lightbulb mr-2"></i>
                        הגדרת Google Sheets
                    </h3>
                    <p class="text-sm mb-3">
                        לקבלת כל הלידים אוטומטית בגוגל שייטס, יש להגדיר את ה-Google Apps Script.
                    </p>
                    <div class="flex space-x-2">
                        <a href="GOOGLE_SHEETS_SETUP.md" target="_blank" class="btn-secondary text-sm">
                            <i class="fas fa-book mr-2"></i>
                            מדריך הגדרה
                        </a>
                        <a href="https://docs.google.com/spreadsheets/d/1yTzBVYBBpCyxBoS1SOpUdMXmni7rVlI-jPjyfUlioxk/edit" target="_blank" class="btn-primary text-sm">
                            <i class="fas fa-external-link-alt mr-2"></i>
                            פתח Google Sheets
                        </a>
                    </div>
                </div>
            </div>
        `;
    },

    // Export leads to CSV
    exportLeads() {
        const leads = JSON.parse(localStorage.getItem('medicaltlv_leads') || '[]');
        
        if (leads.length === 0) {
            this.showNotification('אין לידים לייצוא', 'warning');
            return;
        }

        const headers = ['תאריך', 'שם', 'טלפון', 'אימייל', 'טיפול', 'תאריך מועדף', 'שעה', 'הערות', 'עדיפות'];
        const csvContent = [
            headers.join(','),
            ...leads.map(lead => [
                new Date(lead.localTimestamp).toLocaleString('he-IL'),
                lead.name,
                lead.phone,
                lead.email || '',
                lead.treatment,
                lead.date || '',
                lead.time || '',
                (lead.notes || '').replace(/,/g, ';'),
                lead.priority
            ].join(','))
        ].join('\n');

        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `Medical_TLV_Leads_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();

        this.showNotification('קובץ הלידים ירד בהצלחה', 'success');
    },
    
    // Show panel
    showPanel() {
        const panel = document.getElementById('adminPanel');
        if (panel) {
            panel.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },
    
    // Close panel
    closePanel() {
        const panel = document.getElementById('adminPanel');
        if (panel) {
            panel.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    },
    
    // Update setting
    updateSetting(key, value) {
        this.settings[key] = value;
        
        // Update main app settings
        if (window.MedicalTLVApp) {
            window.MedicalTLVApp.settings[key] = value;
            window.MedicalTLVApp.saveSettings();
        }
        
        this.showNotification(`עודכן: ${key}`, 'success');
    },
    
    // Save all settings
    saveAllSettings() {
        localStorage.setItem('medicaltlv_admin_settings', JSON.stringify(this.settings));
        
        if (window.MedicalTLVApp) {
            window.MedicalTLVApp.saveSettings();
        }
        
        this.showNotification('כל ההגדרות נשמרו בהצלחה!', 'success');
    },
    
    // Load settings
    loadSettings() {
        const saved = localStorage.getItem('medicaltlv_admin_settings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
        }
        
        // Sync with main app
        if (window.MedicalTLVApp) {
            this.settings = { ...this.settings, ...window.MedicalTLVApp.settings };
        }
    },
    
    // Add team member
    addTeamMember() {
        this.showNotification('פונקציה זו תתווסף בגרסה הבאה', 'info');
    },
    
    // Add media
    addMedia() {
        this.showNotification('פונקציה זו תתווסף בגרסה הבאה', 'info');
    },
    
    // Show notification
    showNotification(message, type = 'info') {
        if (window.MedicalTLVApp && window.MedicalTLVApp.showNotification) {
            window.MedicalTLVApp.showNotification(message, type);
        } else {
            console.log(`${type.toUpperCase()}: ${message}`);
        }
    }
};

// Global function
function openAdminPanel() {
    MedicalTLVAdmin.openPanel();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    MedicalTLVAdmin.init();
});

// Export for other modules
window.MedicalTLVAdmin = MedicalTLVAdmin;
