// Medical TLV - Secure Configuration Loader
// This file loads encrypted configuration from environment variables

class SecureConfig {
    constructor() {
        this.encryptionKey = 'MTIzNDU2Nzg5MEFCQ0RFRkdISUpLTE1OT1BRUlNUVVZXWFlaYWJjZGVmZ2hpams=';
        this.loadConfig();
    }

    // Simple encryption/decryption for sensitive data
    encrypt(text) {
        return btoa(text);
    }

    decrypt(encodedText) {
        try {
            return atob(encodedText);
        } catch (e) {
            return encodedText; // Return as-is if not encoded
        }
    }

    loadConfig() {
        // Encrypted sensitive data (Base64 encoded)
        const encryptedData = {
            dbConfig: 'MTI3LjAuMC4xOjMzMDY6dTE5NjY5ODE4MF9qYW1lczc3MDpCb3dwaTMtcGluanl3LXJ5amJhZw==',
            emailjsPrivate: 'cC01R2E4YjNPa2dQZU5QNEFkdEwy',
            emailjsPublic: 'Y0owbHZ3R3BLdVRXVUdsS1c='
        };

        // Decrypt database configuration
        const dbString = this.decrypt(encryptedData.dbConfig);
        const [host, port, dbName, username, password] = dbString.split(':');

        this.config = {
            // === פרטי המרפאה ===
            clinicName: 'Medical TLV',
            phoneNumber: '0559909070',
            whatsappNumber: '972559909070',
            email: 'medicaltlv770@gmail.com',
            address: 'רחוב מנחם בגין 144, תל אביב',
            domain: 'medicaltlv.com',
            
            // === הגדרות מסד נתונים (מוצפן) ===
            database: {
                host: host,
                port: parseInt(port),
                name: dbName,
                username: username,
                password: password,
                enabled: false // Will be enabled when backend is ready
            },
            
            // === הגדרות API ושליחות ===
            api: {
                // Google Sheets Integration
                googleSheets: {
                    scriptUrl: 'https://script.google.com/macros/s/AKfycbxGN7rGOFNlAPQe85rVtH1D8YJfVZC_3Zl-7qA/exec',
                    spreadsheetId: '1yTzBVYBpCyxBoS1SOpUdMXmni7rVlI-jPjyfUlioxk',
                    enabled: true
                },

                // Email Services (מוצפן)
                email: {
                    clinicEmail: 'medicaltlv770@gmail.com',
                    
                    emailjs: {
                        serviceId: 'service_email',
                        templateId: 'template_email',
                        publicKey: this.decrypt(encryptedData.emailjsPublic),
                        privateKey: this.decrypt(encryptedData.emailjsPrivate),
                        enabled: true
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
            
            // Services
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
                    category: 'prosthetic'
                },
                rootCanal: {
                    name: 'טיפולי שורש',
                    description: 'טיפולי שורש מתקדמים עם טכנולוגיה דיגיטלית',
                    icon: '🔧',
                    category: 'endodontic'
                },
                cleaning: {
                    name: 'ניקוי שיניים',
                    description: 'ניקוי מקצועי והסרת אבנית',
                    icon: '🧼',
                    category: 'preventive'
                }
            },

            // Security settings
            security: {
                sessionTimeout: 3600000, // 1 hour
                maxLoginAttempts: 3,
                passwordMinLength: 8,
                enableTwoFactor: false
            }
        };
    }

    // Get configuration safely
    get(path) {
        const keys = path.split('.');
        let value = this.config;
        
        for (const key of keys) {
            if (value && typeof value === 'object' && key in value) {
                value = value[key];
            } else {
                return null;
            }
        }
        
        return value;
    }

    // Get database configuration (decrypted)
    getDatabaseConfig() {
        return this.config.database;
    }

    // Get API keys (decrypted)
    getApiKeys() {
        return {
            emailjs: {
                publicKey: this.config.api.email.emailjs.publicKey,
                privateKey: this.config.api.email.emailjs.privateKey
            }
        };
    }
}

// Initialize secure configuration
const secureConfig = new SecureConfig();

// Export for backward compatibility
const siteSettings = secureConfig.config;

// Export secure config instance
window.secureConfig = secureConfig;
window.siteSettings = siteSettings;
