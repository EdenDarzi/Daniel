// Medical TLV PWA Icons and App Configuration
// Author: Medical TLV Development Team
// Version: 1.0.0

// PWA Icon Generator and Manager
const PWAIcons = {
    // Icon sizes for PWA
    iconSizes: [
        { size: 16, name: 'favicon-16x16.png' },
        { size: 32, name: 'favicon-32x32.png' },
        { size: 48, name: 'icon-48x48.png' },
        { size: 72, name: 'icon-72x72.png' },
        { size: 96, name: 'icon-96x96.png' },
        { size: 128, name: 'icon-128x128.png' },
        { size: 144, name: 'icon-144x144.png' },
        { size: 152, name: 'icon-152x152.png' },
        { size: 192, name: 'icon-192x192.png' },
        { size: 384, name: 'icon-384x384.png' },
        { size: 512, name: 'icon-512x512.png' }
    ],

    // Generate SVG icon for Medical TLV
    generateSVGIcon(size = 512) {
        return `
            <svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
                        <stop offset="50%" style="stop-color:#764ba2;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#f093fb;stop-opacity:1" />
                    </linearGradient>
                    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="10"/>
                        <feOffset dx="0" dy="8" result="offset"/>
                        <feFlood flood-color="#000000" flood-opacity="0.2"/>
                        <feComposite in2="offset" operator="in"/>
                        <feMerge> 
                            <feMergeNode/>
                            <feMergeNode in="SourceGraphic"/> 
                        </feMerge>
                    </filter>
                </defs>
                
                <!-- Background Circle -->
                <circle cx="256" cy="256" r="240" fill="url(#gradient)" filter="url(#shadow)"/>
                
                <!-- Tooth Shape -->
                <path d="M 200 150 
                         C 180 150, 160 170, 160 190
                         L 160 280
                         C 160 320, 180 350, 200 370
                         C 220 350, 240 320, 240 280
                         L 240 190
                         C 240 170, 220 150, 200 150 Z" 
                      fill="white" opacity="0.9"/>
                
                <path d="M 272 150 
                         C 252 150, 232 170, 232 190
                         L 232 280
                         C 232 320, 252 350, 272 370
                         C 292 350, 312 320, 312 280
                         L 312 190
                         C 312 170, 292 150, 272 150 Z" 
                      fill="white" opacity="0.9"/>
                
                <!-- Sparkle Effects -->
                <circle cx="320" cy="180" r="8" fill="white" opacity="0.8">
                    <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="340" cy="220" r="6" fill="white" opacity="0.6">
                    <animate attributeName="opacity" values="0.6;0.2;0.6" dur="1.5s" repeatCount="indefinite"/>
                </circle>
                <circle cx="180" cy="200" r="5" fill="white" opacity="0.7">
                    <animate attributeName="opacity" values="0.7;0.3;0.7" dur="1.8s" repeatCount="indefinite"/>
                </circle>
                
                <!-- Medical TLV Text -->
                <text x="256" y="420" text-anchor="middle" font-family="Arial, sans-serif" 
                      font-size="32" font-weight="bold" fill="white">Medical TLV</text>
            </svg>
        `;
    },

    // Convert SVG to Canvas for icon generation
    svgToCanvas(svgString, size) {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            const img = new Image();
            
            canvas.width = size;
            canvas.height = size;
            
            img.onload = () => {
                ctx.drawImage(img, 0, 0, size, size);
                resolve(canvas);
            };
            
            const blob = new Blob([svgString], { type: 'image/svg+xml' });
            const url = URL.createObjectURL(blob);
            img.src = url;
        });
    },

    // Generate all PWA icons
    async generateAllIcons() {
        const icons = {};
        
        for (const iconConfig of this.iconSizes) {
            const svgString = this.generateSVGIcon(iconConfig.size);
            const canvas = await this.svgToCanvas(svgString, iconConfig.size);
            const dataUrl = canvas.toDataURL('image/png');
            
            icons[iconConfig.name] = dataUrl;
        }
        
        return icons;
    },

    // Download icon as file
    downloadIcon(dataUrl, filename) {
        const link = document.createElement('a');
        link.download = filename;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    // Download all icons as ZIP (placeholder for future implementation)
    async downloadAllIcons() {
        const icons = await this.generateAllIcons();
        
        // In a real implementation, you would use a library like JSZip
        console.log('Generated icons:', icons);
        
        // For now, download individually
        Object.entries(icons).forEach(([filename, dataUrl]) => {
            setTimeout(() => {
                this.downloadIcon(dataUrl, filename);
            }, 100);
        });
    }
};

// PWA Features Manager
const PWAFeatures = {
    // Check if app is running as PWA
    isPWA() {
        return window.matchMedia('(display-mode: standalone)').matches ||
               window.navigator.standalone ||
               document.referrer.includes('android-app://');
    },

    // Check if app can be installed
    canInstall() {
        return 'beforeinstallprompt' in window;
    },

    // Handle app installation
    async install(deferredPrompt) {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            return outcome === 'accepted';
        }
        return false;
    },

    // Add to home screen guidance for iOS
    showIOSInstallGuide() {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        
        if (isIOS && !this.isPWA()) {
            const modal = document.createElement('div');
            modal.className = 'ios-install-modal fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
            modal.innerHTML = `
                <div class="bg-white rounded-xl p-6 max-w-sm mx-auto text-center">
                    <div class="text-6xl mb-4">📱</div>
                    <h3 class="text-xl font-bold mb-4">התקן את Medical TLV</h3>
                    <div class="text-right mb-4 space-y-2 text-sm">
                        <p>1. לחץ על כפתור השיתוף <span class="inline-block w-5 h-5 bg-blue-500 text-white rounded text-xs flex items-center justify-center">⬆️</span></p>
                        <p>2. בחר "הוסף למסך הבית"</p>
                        <p>3. לחץ "הוסף"</p>
                    </div>
                    <button onclick="this.parentElement.parentElement.remove()" 
                            class="w-full bg-blue-500 text-white py-2 rounded-lg">
                        הבנתי
                    </button>
                </div>
            `;
            
            document.body.appendChild(modal);
            
            setTimeout(() => {
                modal.remove();
            }, 10000);
        }
    },

    // Get device-specific installation instructions
    getInstallInstructions() {
        const userAgent = navigator.userAgent;
        
        if (/iPad|iPhone|iPod/.test(userAgent)) {
            return {
                platform: 'iOS',
                steps: [
                    'לחץ על כפתור השיתוף בדפדפן',
                    'בחר "הוסף למסך הבית"',
                    'לחץ "הוסף"'
                ],
                icon: '🍎'
            };
        } else if (/Android/i.test(userAgent)) {
            return {
                platform: 'Android',
                steps: [
                    'לחץ על תפריט הדפדפן (⋮)',
                    'בחר "הוסף למסך הבית" או "התקן אפליקציה"',
                    'לחץ "התקן"'
                ],
                icon: '🤖'
            };
        } else {
            return {
                platform: 'Desktop',
                steps: [
                    'לחץ על סמל ההתקנה בשורת הכתובות',
                    'בחר "התקן Medical TLV"',
                    'לחץ "התקן"'
                ],
                icon: '💻'
            };
        }
    },

    // Handle app updates
    handleAppUpdate() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                window.location.reload();
            });
        }
    },

    // Share app
    async shareApp() {
        const shareData = {
            title: 'Medical TLV - מרפאת שיניים יוקרתית',
            text: 'מרפאת שיניים יוקרתית עם טכנולוגיות מתקדמות',
            url: window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.log('Error sharing:', err);
                this.fallbackShare(shareData);
            }
        } else {
            this.fallbackShare(shareData);
        }
    },

    // Fallback share for browsers without Web Share API
    fallbackShare(shareData) {
        const shareModal = document.createElement('div');
        shareModal.className = 'share-modal fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
        shareModal.innerHTML = `
            <div class="bg-white rounded-xl p-6 max-w-sm mx-auto">
                <h3 class="text-xl font-bold mb-4 text-center">שתף את Medical TLV</h3>
                <div class="space-y-3">
                    <button onclick="PWAFeatures.shareToWhatsApp('${shareData.url}')" 
                            class="w-full flex items-center justify-center space-x-2 bg-green-500 text-white py-2 rounded-lg">
                        <span>🚀</span>
                        <span>שתף בוואטסאפ</span>
                    </button>
                    <button onclick="PWAFeatures.copyToClipboard('${shareData.url}')" 
                            class="w-full flex items-center justify-center space-x-2 bg-blue-500 text-white py-2 rounded-lg">
                        <span>📋</span>
                        <span>העתק קישור</span>
                    </button>
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                            class="w-full bg-gray-300 text-gray-700 py-2 rounded-lg">
                        סגור
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(shareModal);
    },

    // Share to WhatsApp
    shareToWhatsApp(url) {
        const message = `🦷 *Medical TLV - מרפאת שיניים יוקרתית*\n\nראו את המרפאה המתקדמת שלנו!\n\n${url}`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
        
        // Close share modal
        document.querySelector('.share-modal')?.remove();
    },

    // Copy URL to clipboard
    async copyToClipboard(url) {
        try {
            await navigator.clipboard.writeText(url);
            MedicalTLVUtils.showSuccessMessage('הקישור הועתק בהצלחה!');
        } catch (err) {
            console.error('Failed to copy:', err);
            MedicalTLVUtils.showErrorMessage('שגיאה בהעתקת הקישור');
        }
        
        // Close share modal
        document.querySelector('.share-modal')?.remove();
    }
};

// PWA Splash Screen Manager
const SplashScreen = {
    show() {
        if (PWAFeatures.isPWA()) {
            const splash = document.createElement('div');
            splash.id = 'pwa-splash';
            splash.className = 'pwa-splash';
            splash.innerHTML = `
                <div class="logo">🦷</div>
                <div class="title">Medical TLV</div>
                <div class="subtitle">מרפאת שיניים יוקרתית</div>
                <div class="loader"></div>
            `;
            
            document.body.appendChild(splash);
            
            // Hide after app loads
            setTimeout(() => {
                this.hide();
            }, 2000);
        }
    },

    hide() {
        const splash = document.getElementById('pwa-splash');
        if (splash) {
            splash.classList.add('hidden');
            setTimeout(() => {
                splash.remove();
            }, 500);
        }
    }
};

// App Shortcuts Manager
const AppShortcuts = {
    shortcuts: [
        {
            name: 'קביעת תור',
            short_name: 'תור',
            description: 'קביעת תור למועד',
            url: '/?action=appointment',
            icons: [{ src: '/assets/images/shortcuts/calendar.png', sizes: '96x96' }]
        },
        {
            name: 'צ\'אט בוט',
            short_name: 'צ\'אט',
            description: 'שאל את הבוט שלנו',
            url: '/?action=chat',
            icons: [{ src: '/assets/images/shortcuts/chat.png', sizes: '96x96' }]
        },
        {
            name: 'ייעוץ חינם',
            short_name: 'ייעוץ',
            description: 'קביעת ייעוץ חינם',
            url: '/?action=consultation',
            icons: [{ src: '/assets/images/shortcuts/consultation.png', sizes: '96x96' }]
        }
    ],

    handleShortcut(action) {
        switch (action) {
            case 'appointment':
                MedicalTLVApp.openModal('appointmentModal');
                break;
            case 'chat':
                openChatbot();
                break;
            case 'calculator':
            case 'consultation':
                // Open appointment booking for consultation
                openAppointmentModal();
                break;
            default:
                console.log('Unknown shortcut action:', action);
        }
    }
};

// Initialize PWA features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Show splash screen for PWA
    SplashScreen.show();
    
    // Handle URL parameters for shortcuts
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    if (action) {
        setTimeout(() => {
            AppShortcuts.handleShortcut(action);
        }, 1000);
    }
    
    // Show iOS install guide if applicable
    setTimeout(() => {
        PWAFeatures.showIOSInstallGuide();
    }, 3000);
});

// Export for global use
window.PWAIcons = PWAIcons;
window.PWAFeatures = PWAFeatures;
window.SplashScreen = SplashScreen;
window.AppShortcuts = AppShortcuts;
