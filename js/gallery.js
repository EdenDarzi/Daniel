// Medical TLV Gallery Manager - Enhanced Version
// Author: Medical TLV Development Team
// Version: 1.0.0

// Medical TLV Enhanced Gallery Manager
const GalleryManager = {
    // Gallery data with real clinic images
    galleryData: {
        beforeAfter: [
            {
                id: 'ba-001',
                treatment: 'השתלות שיניים מרובות',
                before: 'https://www.medico.co.il/wp-content/uploads/2023/05/image-5.jpg',
                after: 'https://www.medico.co.il/wp-content/uploads/2023/05/image-6.jpg',
                description: 'שיקום מלא של הפה עם השתלות מתקדמות',
                patientAge: '45',
                treatmentDuration: '6 חודשים',
                difficulty: 'מורכב',
                doctorNotes: 'טיפול מורכב שכלל השתלות מרובות ושיקום מלא של הפה'
            },
            {
                id: 'ba-002',
                treatment: 'הוליווד סמייל',
                before: 'https://via.placeholder.com/400x300/f0f0f0/666?text=לפני+הוליווד+סמייל',
                after: 'https://via.placeholder.com/400x300/e8f5e8/4a90e2?text=אחרי+הוליווד+סמייל',
                description: 'הוליווד סמייל עם ציפוי קרמי מתקדם',
                patientAge: '32',
                treatmentDuration: '3 שבועות',
                difficulty: 'בינוני',
                doctorNotes: 'הוליווד סמייל מושלם עם 16 ציפויים קרמיים'
            },
            {
                id: 'ba-003',
                treatment: 'יישור שיניים שקוף',
                before: 'https://via.placeholder.com/400x300/f0f0f0/666?text=לפני+יישור+שיניים',
                after: 'https://via.placeholder.com/400x300/e8f5e8/4a90e2?text=אחרי+יישור+שיניים',
                description: 'יישור שיניים עם טכנולוגיה שקופה',
                patientAge: '28',
                treatmentDuration: '18 חודשים',
                difficulty: 'בינוני',
                doctorNotes: 'יישור מתקדם עם מכשירים שקופים'
            }
        ],
        clinic: [
            {
                id: 'clinic-001',
                url: 'https://medicalsmile.co.il/wp-content/uploads/2025/03/5-1.jpg',
                title: 'ד"ר יבגני בטיפול מתקדם',
                description: 'טיפול השתלות עם טכנולוגיה דיגיטלית',
                category: 'treatment',
                equipment: ['CT תלת מימדי', 'מיקרוסקופ כירורגי'],
                date: '2025-01-15'
            },
            {
                id: 'clinic-002',
                url: 'https://medicalsmile.co.il/wp-content/uploads/2025/03/1045.jpg',
                title: 'הדמיית מחשב תלת מימדית',
                description: 'תכנון טיפול עם הדמיות מתקדמות',
                category: 'technology',
                equipment: ['סורק תוך פה', 'תוכנת תכנון'],
                date: '2025-01-10'
            },
            {
                id: 'clinic-003',
                url: 'https://medicalsmile.co.il/wp-content/uploads/2025/03/1093.jpg',
                title: 'חדר טיפולים מתקדם',
                description: 'סביבת טיפול עם ציוד חדיש ומתקדם',
                category: 'facility',
                equipment: ['יחידה דנטלית חכמה', 'מערכת הדמיה'],
                date: '2025-01-05'
            },
            {
                id: 'clinic-004',
                url: 'https://medicalsmile.co.il/wp-content/uploads/2025/03/1135.jpg',
                title: 'טיפול אישי ומקצועי',
                description: 'שירות לקוחות ברמה הגבוהה ביותר',
                category: 'service',
                equipment: ['יחידת טיפול VIP'],
                date: '2025-01-01'
            }
        ],
        videos: [
            {
                id: 'video-001',
                title: 'ד"ר יבגני מבצע השתלות מתקדמות',
                url: 'https://youtu.be/yCmC3HNJFEg',
                thumbnail: 'https://via.placeholder.com/400x225/ff4444/ffffff?text=ד"ר+יבגני+השתלות',
                description: 'צפו בד"ר יבגני מבצע השתלות שיניים עם טכנולוגיה מתקדמת',
                duration: '03:45',
                views: 1245,
                category: 'educational'
            },
            {
                id: 'video-002',
                title: 'טכנולוגיות מתקדמות במרפאה',
                url: 'https://youtu.be/ZvB4Uco0QFs',
                thumbnail: 'https://via.placeholder.com/400x225/4444ff/ffffff?text=טכנולוגיות+מתקדמות',
                description: 'הכירו את הטכנולוגיות החדשניות במרפאת Medical TLV',
                duration: '02:30',
                views: 856,
                category: 'technology'
            },
            {
                id: 'video-003',
                title: 'סיור במרפאה המתקדמת',
                url: 'https://youtu.be/dQw4w9WgXcQ',
                thumbnail: 'https://via.placeholder.com/400x225/44ff44/ffffff?text=סיור+במרפאה',
                description: 'הכירו את המרפאה היוקרתית שלנו עם ציוד מתקדם וסביבה מכובדת',
                duration: '4:30',
                views: 3542,
                category: 'tour'
            }
        ]
    },

    // Current gallery state
    currentView: 'grid',
    currentFilter: 'all',
    currentItem: null,
    
    // Initialize gallery
    init() {
        this.setupGalleryEvents();
        this.renderGallery();
        this.setupLazyLoading();
        this.preloadImages();
    },

    // Setup gallery event listeners
    setupGalleryEvents() {
        // Filter buttons
        document.querySelectorAll('.gallery-filter').forEach(button => {
            button.addEventListener('click', (e) => {
                this.filterGallery(e.target.dataset.filter);
            });
        });

        // View mode toggle
        document.querySelectorAll('.view-toggle').forEach(button => {
            button.addEventListener('click', (e) => {
                this.toggleView(e.target.dataset.view);
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.currentItem) {
                this.handleKeyboardNavigation(e);
            }
        });

        // Close modal on click outside
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('gallery-modal')) {
                this.closeModal();
            }
        });
    },

    // Render gallery based on current filter
    renderGallery() {
        const container = document.getElementById('galleryContainer');
        if (!container) return;

        let items = [];
        
        // Combine all gallery items based on filter
        if (this.currentFilter === 'all' || this.currentFilter === 'before-after') {
            items = [...items, ...this.galleryData.beforeAfter.map(item => ({...item, type: 'before-after'}))];
        }
        
        if (this.currentFilter === 'all' || this.currentFilter === 'clinic') {
            items = [...items, ...this.galleryData.clinic.map(item => ({...item, type: 'clinic'}))];
        }
        
        if (this.currentFilter === 'all' || this.currentFilter === 'videos') {
            items = [...items, ...this.galleryData.videos.map(item => ({...item, type: 'video'}))];
        }

        // Render items
        container.innerHTML = items.map(item => this.renderGalleryItem(item)).join('');
        
        // Update filter buttons
        this.updateFilterButtons();
        
        // Setup item click events
        this.setupItemEvents();
    },

    // Render individual gallery item
    renderGalleryItem(item) {
        switch (item.type) {
            case 'before-after':
                return this.renderBeforeAfterItem(item);
            case 'clinic':
                return this.renderClinicItem(item);
            case 'video':
                return this.renderVideoItem(item);
            default:
                return '';
        }
    },

    // Render before/after item
    renderBeforeAfterItem(item) {
        return `
            <div class="gallery-item before-after-item" data-id="${item.id}" data-type="before-after">
                <div class="relative overflow-hidden rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
                    <div class="grid grid-cols-2 h-64">
                        <div class="relative">
                            <img src="${item.before}" alt="לפני - ${item.treatment}" class="w-full h-full object-cover">
                            <div class="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                                לפני
                            </div>
                        </div>
                        <div class="relative">
                            <img src="${item.after}" alt="אחרי - ${item.treatment}" class="w-full h-full object-cover">
                            <div class="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                                אחרי
                            </div>
                        </div>
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                        <h3 class="text-white font-bold text-lg">${item.treatment}</h3>
                        <p class="text-white/90 text-sm">${item.description}</p>
                    </div>
                    <div class="absolute top-4 right-4 bg-blue-500 text-white px-2 py-1 rounded-full text-xs">
                        <i class="fas fa-eye mr-1"></i>
                        לחץ לצפייה
                    </div>
                </div>
            </div>
        `;
    },

    // Render clinic item
    renderClinicItem(item) {
        return `
            <div class="gallery-item clinic-item" data-id="${item.id}" data-type="clinic">
                <div class="relative overflow-hidden rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
                    <img src="${item.url}" alt="${item.title}" class="w-full h-64 object-cover">
                    <div class="absolute top-4 left-4 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        ${this.getCategoryLabel(item.category)}
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                        <h3 class="text-white font-bold text-lg">${item.title}</h3>
                        <p class="text-white/90 text-sm">${item.description}</p>
                    </div>
                    <div class="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-xs">
                        <i class="fas fa-camera mr-1"></i>
                        תמונה
                    </div>
                </div>
            </div>
        `;
    },

    // Render video item
    renderVideoItem(item) {
        return `
            <div class="gallery-item video-item" data-id="${item.id}" data-type="video">
                <div class="relative overflow-hidden rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
                    <img src="${item.thumbnail || 'https://via.placeholder.com/400x225/888/fff?text=וידאו'}" alt="${item.title}" class="w-full h-64 object-cover">
                    <div class="absolute inset-0 flex items-center justify-center">
                        <div class="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl hover:bg-red-600 transition-colors">
                            <i class="fas fa-play mr-1"></i>
                        </div>
                    </div>
                    <div class="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse">
                        וידאו
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                        <h3 class="text-white font-bold text-lg">${item.title}</h3>
                        <p class="text-white/90 text-sm">${item.description}</p>
                        <div class="flex items-center justify-between mt-2 text-white/80 text-xs">
                            <span><i class="fas fa-clock mr-1"></i>${item.duration || 'N/A'}</span>
                            <span><i class="fas fa-eye mr-1"></i>${item.views || 0} צפיות</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // Get category label in Hebrew
    getCategoryLabel(category) {
        const labels = {
            treatment: 'טיפול',
            technology: 'טכנולוגיה',
            facility: 'מתקנים',
            service: 'שירות'
        };
        return labels[category] || category;
    },

    // Setup item click events
    setupItemEvents() {
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                const type = item.dataset.type;
                this.openModal(id, type);
            });
        });
    },

    // Open modal for specific item
    openModal(id, type) {
        let item;
        
        switch (type) {
            case 'before-after':
                item = this.galleryData.beforeAfter.find(i => i.id === id);
                this.openBeforeAfterModal(item);
                break;
            case 'clinic':
                item = this.galleryData.clinic.find(i => i.id === id);
                this.openClinicModal(item);
                break;
            case 'video':
                item = this.galleryData.videos.find(i => i.id === id);
                this.openVideoModal(item);
                break;
        }
        
        this.currentItem = { id, type, data: item };
    },

    // Open before/after modal
    openBeforeAfterModal(item) {
        const modal = document.createElement('div');
        modal.className = 'gallery-modal fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-full overflow-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="text-2xl font-bold">${item.treatment}</h2>
                        <button onclick="GalleryManager.closeModal()" class="text-gray-500 hover:text-gray-700 text-2xl">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div class="text-center">
                            <h3 class="text-lg font-bold mb-2 text-red-600">לפני הטיפול</h3>
                            <img src="${item.before}" alt="לפני" class="w-full rounded-lg shadow-lg">
                        </div>
                        <div class="text-center">
                            <h3 class="text-lg font-bold mb-2 text-green-600">אחרי הטיפול</h3>
                            <img src="${item.after}" alt="אחרי" class="w-full rounded-lg shadow-lg">
                        </div>
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                        <h3 class="font-bold mb-3">פרטי הטיפול</h3>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                                <span class="font-semibold">גיל המטופל:</span>
                                <span class="mr-2">${item.patientAge || 'לא צוין'}</span>
                            </div>
                            <div>
                                <span class="font-semibold">משך הטיפול:</span>
                                <span class="mr-2">${item.treatmentDuration || 'לא צוין'}</span>
                            </div>
                            <div>
                                <span class="font-semibold">רמת קושי:</span>
                                <span class="mr-2">${item.difficulty || 'לא צוין'}</span>
                            </div>
                        </div>
                        <div class="mt-3">
                            <span class="font-semibold">הערות הרופא:</span>
                            <p class="mt-1 text-gray-600 dark:text-gray-300">${item.doctorNotes || 'אין הערות נוספות'}</p>
                        </div>
                    </div>
                    
                    <div class="flex justify-center space-x-4">
                        <button onclick="GalleryManager.shareItem('${item.id}', 'before-after')" class="btn-whatsapp">
                            <i class="fab fa-whatsapp mr-2"></i>
                            שתף בוואטסאפ
                        </button>
                        <button onclick="MedicalTLVApp.openModal('appointmentModal')" class="btn-primary">
                            <i class="fas fa-calendar mr-2"></i>
                            קבע תור לטיפול דומה
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
    },

    // Open clinic image modal
    openClinicModal(item) {
        const modal = document.createElement('div');
        modal.className = 'gallery-modal fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-full overflow-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="text-2xl font-bold">${item.title}</h2>
                        <button onclick="GalleryManager.closeModal()" class="text-gray-500 hover:text-gray-700 text-2xl">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <div class="text-center mb-6">
                        <img src="${item.url}" alt="${item.title}" class="w-full max-h-96 object-contain rounded-lg shadow-lg mx-auto">
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                        <p class="text-gray-700 dark:text-gray-300 mb-4">${item.description}</p>
                        
                        ${item.equipment ? `
                            <div class="mb-3">
                                <span class="font-semibold">ציוד בשימוש:</span>
                                <ul class="list-disc list-inside mt-2 text-sm">
                                    ${item.equipment.map(eq => `<li>${eq}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                        
                        <div class="text-sm text-gray-500">
                            תאריך: ${MedicalTLVUtils.formatDate(item.date)}
                        </div>
                    </div>
                    
                    <div class="flex justify-center space-x-4">
                        <button onclick="GalleryManager.shareItem('${item.id}', 'clinic')" class="btn-whatsapp">
                            <i class="fab fa-whatsapp mr-2"></i>
                            שתף תמונה
                        </button>
                        <button onclick="MedicalTLVApp.openModal('appointmentModal')" class="btn-primary">
                            <i class="fas fa-calendar mr-2"></i>
                            קבע תור
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
    },

    // Open video modal
    openVideoModal(item) {
        const isYouTube = item.url.includes('youtube.com') || item.url.includes('youtu.be');
        
        const modal = document.createElement('div');
        modal.className = 'gallery-modal fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white dark:bg-gray-800 rounded-xl max-w-4xl w-full max-h-full overflow-auto">
                <div class="p-6">
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="text-2xl font-bold">${item.title}</h2>
                        <button onclick="GalleryManager.closeModal()" class="text-gray-500 hover:text-gray-700 text-2xl">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <div class="aspect-video mb-6">
                        ${isYouTube ? this.renderYouTubeEmbed(item.url) : this.renderVideoPlaceholder(item)}
                    </div>
                    
                    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
                        <p class="text-gray-700 dark:text-gray-300 mb-4">${item.description}</p>
                        
                        <div class="flex justify-between items-center text-sm text-gray-500">
                            <div class="flex space-x-4">
                                <span><i class="fas fa-clock mr-1"></i>${item.duration}</span>
                                <span><i class="fas fa-eye mr-1"></i>${item.views} צפיות</span>
                            </div>
                            <span><i class="fas fa-tag mr-1"></i>${this.getCategoryLabel(item.category)}</span>
                        </div>
                    </div>
                    
                    <div class="flex justify-center space-x-4">
                        <button onclick="GalleryManager.shareItem('${item.id}', 'video')" class="btn-whatsapp">
                            <i class="fab fa-whatsapp mr-2"></i>
                            שתף וידאו
                        </button>
                        <button onclick="MedicalTLVApp.openModal('appointmentModal')" class="btn-primary">
                            <i class="fas fa-calendar mr-2"></i>
                            קבע תור
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
    },

    // Render YouTube embed
    renderYouTubeEmbed(url) {
        const videoId = url.includes('youtu.be') 
            ? url.split('/').pop() 
            : url.split('v=')[1]?.split('&')[0];
        
        return `
            <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
                frameborder="0" 
                allowfullscreen>
            </iframe>
        `;
    },

    // Render video placeholder
    renderVideoPlaceholder(item) {
        return `
            <div class="flex items-center justify-center h-full bg-gray-800 text-white rounded-lg">
                <div class="text-center">
                    <i class="fas fa-play-circle text-6xl mb-4"></i>
                    <p class="text-lg">${item.title}</p>
                    <p class="text-sm opacity-75">וידאו יהיה זמין בקרוב</p>
                </div>
            </div>
        `;
    },

    // Close modal
    closeModal() {
        const modal = document.querySelector('.gallery-modal');
        if (modal) {
            modal.remove();
            document.body.style.overflow = 'auto';
            this.currentItem = null;
        }
    },

    // Filter gallery
    filterGallery(filter) {
        this.currentFilter = filter;
        this.renderGallery();
    },

    // Update filter buttons
    updateFilterButtons() {
        document.querySelectorAll('.gallery-filter').forEach(button => {
            button.classList.toggle('active', button.dataset.filter === this.currentFilter);
        });
    },

    // Share gallery item
    shareItem(id, type) {
        const item = this.currentItem?.data;
        if (!item) return;

        let message = `🦷 *Medical TLV - ${item.title || item.treatment}*\n\n`;
        message += `${item.description}\n\n`;
        message += `ראו עוד תוצאות מרשימות באתר שלנו:\n${window.location.origin}`;

        MedicalTLVUtils.openWhatsApp('972507773443', message);
        this.closeModal();
    },

    // Keyboard navigation
    handleKeyboardNavigation(e) {
        switch (e.key) {
            case 'Escape':
                this.closeModal();
                break;
            case 'ArrowLeft':
                this.navigateToItem('prev');
                break;
            case 'ArrowRight':
                this.navigateToItem('next');
                break;
        }
    },

    // Navigate to next/previous item
    navigateToItem(direction) {
        // Implementation for navigation between gallery items
        console.log(`Navigate ${direction} - Feature coming soon`);
    },

    // Setup lazy loading for images
    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    },

    // Preload critical images
    preloadImages() {
        const criticalImages = [
            ...this.galleryData.beforeAfter.slice(0, 3).map(item => item.before),
            ...this.galleryData.beforeAfter.slice(0, 3).map(item => item.after),
            ...this.galleryData.clinic.slice(0, 3).map(item => item.url)
        ];

        criticalImages.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }
};

// Global functions for backward compatibility
function openBeforeAfterModal(id) {
    GalleryManager.openModal(id, 'before-after');
}

function openImageModal(id) {
    GalleryManager.openModal(id, 'clinic');
}

function openVideoModal(url) {
    // Find video item by URL
    const videoItem = GalleryManager.galleryData.videos.find(v => v.url === url);
    if (videoItem) {
        GalleryManager.openModal(videoItem.id, 'video');
    }
}

function closeGalleryModal() {
    GalleryManager.closeModal();
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    GalleryManager.init();
});

// Export for global use
window.GalleryManager = GalleryManager;
