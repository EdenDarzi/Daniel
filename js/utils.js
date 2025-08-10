// Medical TLV Utility Functions - Enhanced Version
// Author: Medical TLV Development Team
// Version: 2.0.0

// Utility Functions Collection
const MedicalTLVUtils = {
    // Date and Time Utilities
    formatDate(date, format = 'he-IL') {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        };
        return new Date(date).toLocaleDateString(format, options);
    },

    formatTime(date, format = 'he-IL') {
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        };
        return new Date(date).toLocaleTimeString(format, options);
    },

    getHebrewDate(date = new Date()) {
        const hebrewMonths = [
            'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
            'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'
        ];
        const hebrewDays = [
            'ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'
        ];
        
        const day = date.getDate();
        const month = hebrewMonths[date.getMonth()];
        const year = date.getFullYear();
        const dayName = hebrewDays[date.getDay()];
        
        return `יום ${dayName}, ${day} ב${month} ${year}`;
    },

    isWorkingDay(date) {
        const day = date.getDay();
        return day >= 1 && day <= 5; // Monday to Friday
    },

    isWorkingHour(date) {
        const hour = date.getHours();
        const day = date.getDay();
        
        // Sunday-Thursday: 8:00-19:00, Friday: 8:00-14:00
        if (day >= 1 && day <= 4) {
            return hour >= 8 && hour < 19;
        } else if (day === 5) {
            return hour >= 8 && hour < 14;
        }
        return false;
    },

    // Validation Utilities
    validatePhone(phone) {
        const phoneRegex = /^(\+972|0)([2-9]\d{7,8})$/;
        return phoneRegex.test(phone.replace(/[-\s]/g, ''));
    },

    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    validateHebrewName(name) {
        const hebrewRegex = /^[\u0590-\u05FF\s]+$/;
        return hebrewRegex.test(name) && name.trim().length >= 2;
    },

    sanitizeInput(input) {
        return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                   .replace(/[<>]/g, '')
                   .trim();
    },

    // Storage Utilities
    setLocalStorage(key, value) {
        try {
            localStorage.setItem(`medicaltlv_${key}`, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('LocalStorage error:', error);
            return false;
        }
    },

    getLocalStorage(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(`medicaltlv_${key}`);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('LocalStorage error:', error);
            return defaultValue;
        }
    },

    removeLocalStorage(key) {
        try {
            localStorage.removeItem(`medicaltlv_${key}`);
            return true;
        } catch (error) {
            console.error('LocalStorage error:', error);
            return false;
        }
    },

    // Device Detection Utilities
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },

    isIOS() {
        return /iPad|iPhone|iPod/.test(navigator.userAgent);
    },

    isAndroid() {
        return /Android/i.test(navigator.userAgent);
    },

    getDeviceType() {
        if (this.isMobile()) {
            return this.isIOS() ? 'ios' : this.isAndroid() ? 'android' : 'mobile';
        }
        return 'desktop';
    },

    // WhatsApp Utilities
    formatWhatsAppMessage(data) {
        let message = `🦷 *הודעה מהאתר Medical TLV*\n\n`;
        
        Object.entries(data).forEach(([key, value]) => {
            if (value) {
                const label = this.getWhatsAppFieldLabel(key);
                message += `${label}: ${value}\n`;
            }
        });
        
        message += `\nתאריך: ${this.getHebrewDate()}\n`;
        message += `שעה: ${this.formatTime(new Date())}\n`;
        
        return message;
    },

    getWhatsAppFieldLabel(field) {
        const labels = {
            name: '👤 *שם*',
            phone: '📱 *טלפון*',
            email: '📧 *אימייל*',
            treatment: '🩺 *טיפול*',
            date: '📅 *תאריך*',
            time: '🕐 *שעה*',
            message: '💬 *הודעה*',
            notes: '📝 *הערות*',
            amount: '💰 *סכום*',
            consultation: '👨‍⚕️ *ייעוץ*'
        };
        return labels[field] || `*${field}*`;
    },

    openWhatsApp(phoneNumber, message) {
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(url, '_blank');
    },

    // Form Utilities
    serializeForm(form) {
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = this.sanitizeInput(value);
        }
        
        return data;
    },

    validateForm(form, rules) {
        const errors = {};
        const data = this.serializeForm(form);
        
        Object.entries(rules).forEach(([field, rule]) => {
            const value = data[field];
            
            if (rule.required && (!value || value.trim() === '')) {
                errors[field] = 'שדה זה הוא חובה';
            } else if (value) {
                if (rule.type === 'email' && !this.validateEmail(value)) {
                    errors[field] = 'כתובת אימייל לא תקינה';
                } else if (rule.type === 'phone' && !this.validatePhone(value)) {
                    errors[field] = 'מספר טלפון לא תקין';
                } else if (rule.type === 'hebrew' && !this.validateHebrewName(value)) {
                    errors[field] = 'יש להזין שם בעברית';
                } else if (rule.minLength && value.length < rule.minLength) {
                    errors[field] = `יש להזין לפחות ${rule.minLength} תווים`;
                }
            }
        });
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    },

    // Animation Utilities
    animateNumber(element, start, end, duration = 1000) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.round(current).toLocaleString();
        }, 16);
    },

    // Performance Utilities
    debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    },

    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Error Handling Utilities
    showErrorMessage(message, duration = 5000) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'fixed top-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm';
        errorDiv.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-exclamation-circle mr-2"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="mr-2 text-white/80 hover:text-white">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, duration);
    },

    showSuccessMessage(message, duration = 5000) {
        const successDiv = document.createElement('div');
        successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm';
        successDiv.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-check-circle mr-2"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" class="mr-2 text-white/80 hover:text-white">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.remove();
            }
        }, duration);
    },

    // Random Utilities
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
};

// Backward compatibility - keep old API working
const deviceDetection = {
    isMobile: () => MedicalTLVUtils.isMobile(),
    isTablet: () => /iPad|Android/i.test(navigator.userAgent) && !MedicalTLVUtils.isMobile(),
    isDesktop: () => !MedicalTLVUtils.isMobile(),
    getDeviceType: () => MedicalTLVUtils.getDeviceType()
};

const storage = {
    set: (key, value) => MedicalTLVUtils.setLocalStorage(key, value),
    get: (key, defaultValue = null) => MedicalTLVUtils.getLocalStorage(key, defaultValue),
    remove: (key) => MedicalTLVUtils.removeLocalStorage(key)
};

// Export for use in other modules
window.MedicalTLVUtils = MedicalTLVUtils;
window.deviceDetection = deviceDetection;
window.storage = storage;

// Date and Time Utilities
const dateUtils = {
    formatDate: (date, locale = 'he-IL') => {
        return new Date(date).toLocaleDateString(locale);
    },
    
    formatTime: (time, locale = 'he-IL') => {
        return new Date(`2000-01-01T${time}`).toLocaleTimeString(locale, {
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    isWeekend: (date) => {
        const day = new Date(date).getDay();
        return day === 6; // Saturday in Israel
    },
    
    isBusinessDay: (date) => {
        const dayName = dateUtils.getDayName(date);
        const businessHours = siteSettings.businessHours[dayName];
        return businessHours && !businessHours.closed;
    },
    
    getDayName: (date) => {
        const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        return days[new Date(date).getDay()];
    },
    
    addDays: (date, days) => {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    },
    
    getAvailableDates: (startDate, numberOfDays = 30) => {
        const availableDates = [];
        const start = new Date(startDate);
        
        for (let i = 0; i < numberOfDays; i++) {
            const currentDate = dateUtils.addDays(start, i);
            const dateString = currentDate.toISOString().split('T')[0];
            
            if (dateUtils.isBusinessDay(currentDate) && 
                !siteSettings.blockedDates.includes(dateString)) {
                availableDates.push(dateString);
            }
        }
        
        return availableDates;
    }
};

// Form Validation
const validation = {
    email: (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    phone: (phone) => {
        const regex = /^[0-9+\-\s()]+$/;
        return regex.test(phone) && phone.length >= 9;
    },
    
    name: (name) => {
        return name.trim().length >= 2;
    },
    
    required: (value) => {
        return value && value.toString().trim().length > 0;
    },
    
    validateForm: (formData, rules) => {
        const errors = {};
        
        for (const field in rules) {
            const rule = rules[field];
            const value = formData[field];
            
            if (rule.required && !validation.required(value)) {
                errors[field] = 'שדה חובה';
                continue;
            }
            
            if (value && rule.type) {
                switch (rule.type) {
                    case 'email':
                        if (!validation.email(value)) {
                            errors[field] = 'כתובת אימייל לא תקינה';
                        }
                        break;
                    case 'phone':
                        if (!validation.phone(value)) {
                            errors[field] = 'מספר טלפון לא תקין';
                        }
                        break;
                    case 'name':
                        if (!validation.name(value)) {
                            errors[field] = 'שם חייב להכיל לפחות 2 תווים';
                        }
                        break;
                }
            }
            
            if (value && rule.minLength && value.length < rule.minLength) {
                errors[field] = `חייב להכיל לפחות ${rule.minLength} תווים`;
            }
            
            if (value && rule.maxLength && value.length > rule.maxLength) {
                errors[field] = `לא יכול להכיל יותר מ-${rule.maxLength} תווים`;
            }
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }
};

// Animation Utilities
const animations = {
    fadeIn: (element, duration = 300) => {
        element.style.opacity = '0';
        element.style.display = 'block';
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            element.style.opacity = progress;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },
    
    fadeOut: (element, duration = 300) => {
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            element.style.opacity = 1 - progress;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
            }
        };
        
        requestAnimationFrame(animate);
    },
    
    slideDown: (element, duration = 300) => {
        element.style.height = '0';
        element.style.overflow = 'hidden';
        element.style.display = 'block';
        
        const targetHeight = element.scrollHeight;
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            element.style.height = (targetHeight * progress) + 'px';
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.style.height = 'auto';
                element.style.overflow = 'visible';
            }
        };
        
        requestAnimationFrame(animate);
    },
    
    slideUp: (element, duration = 300) => {
        const targetHeight = element.scrollHeight;
        element.style.height = targetHeight + 'px';
        element.style.overflow = 'hidden';
        
        let start = null;
        const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            element.style.height = (targetHeight * (1 - progress)) + 'px';
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
                element.style.height = 'auto';
                element.style.overflow = 'visible';
            }
        };
        
        requestAnimationFrame(animate);
    }
};

// Toast Notifications
const toast = {
    show: (message, type = 'info', duration = 3000) => {
        // Remove existing toasts
        const existingToasts = document.querySelectorAll('.toast');
        existingToasts.forEach(toast => toast.remove());
        
        const toastElement = document.createElement('div');
        toastElement.className = `toast toast-${type} fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm`;
        
        const colors = {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white',
            warning: 'bg-yellow-500 text-black',
            info: 'bg-blue-500 text-white'
        };
        
        toastElement.className += ` ${colors[type] || colors.info}`;
        toastElement.textContent = message;
        
        document.body.appendChild(toastElement);
        
        // Animate in
        animations.fadeIn(toastElement);
        
        // Auto remove
        setTimeout(() => {
            animations.fadeOut(toastElement, 300);
            setTimeout(() => {
                if (toastElement.parentNode) {
                    toastElement.remove();
                }
            }, 300);
        }, duration);
    },
    
    success: (message, duration) => toast.show(message, 'success', duration),
    error: (message, duration) => toast.show(message, 'error', duration),
    warning: (message, duration) => toast.show(message, 'warning', duration),
    info: (message, duration) => toast.show(message, 'info', duration)
};

// Loading Overlay
const loading = {
    show: (message = 'טוען...') => {
        const existingLoader = document.getElementById('loadingOverlay');
        if (existingLoader) return;
        
        const loader = document.createElement('div');
        loader.id = 'loadingOverlay';
        loader.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        loader.innerHTML = `
            <div class="bg-white dark:bg-gray-800 p-6 rounded-lg text-center">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p class="text-gray-700 dark:text-gray-300">${message}</p>
            </div>
        `;
        
        document.body.appendChild(loader);
        animations.fadeIn(loader);
    },
    
    hide: () => {
        const loader = document.getElementById('loadingOverlay');
        if (loader) {
            animations.fadeOut(loader, 300);
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.remove();
                }
            }, 300);
        }
    }
};

// API Utilities
const api = {
    request: async (url, options = {}) => {
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            }
        };
        
        const config = { ...defaultOptions, ...options };
        
        try {
            const response = await fetch(url, config);
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }
            
            return { success: true, data };
        } catch (error) {
            console.error('API Request failed:', error);
            return { success: false, error: error.message };
        }
    },
    
    get: (url, options = {}) => api.request(url, { ...options, method: 'GET' }),
    
    post: (url, data, options = {}) => api.request(url, {
        ...options,
        method: 'POST',
        body: JSON.stringify(data)
    }),
    
    put: (url, data, options = {}) => api.request(url, {
        ...options,
        method: 'PUT',
        body: JSON.stringify(data)
    }),
    
    delete: (url, options = {}) => api.request(url, { ...options, method: 'DELETE' })
};

// URL and Navigation Utilities
const navigation = {
    scrollToElement: (element, offset = 80) => {
        const targetElement = typeof element === 'string' 
            ? document.querySelector(element) 
            : element;
            
        if (targetElement) {
            const targetPosition = targetElement.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    },
    
    scrollToTop: () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },
    
    getCurrentSection: () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (scrollPosition >= section.offsetTop) {
                return section.id;
            }
        }
        
        return null;
    }
};

// Debounce and Throttle
const performanceUtils = {
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    throttle: (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Analytics (placeholder for future implementation)
const analytics = {
    track: (event, properties = {}) => {
        if (siteSettings.settings.analytics) {
            console.log('Analytics:', event, properties);
            // Here you would integrate with Google Analytics, etc.
        }
    },
    
    pageView: (page) => {
        analytics.track('page_view', { page });
    },
    
    buttonClick: (buttonName) => {
        analytics.track('button_click', { button: buttonName });
    },
    
    formSubmit: (formName) => {
        analytics.track('form_submit', { form: formName });
    }
};

// Error Handling
const errorHandler = {
    log: (error, context = '') => {
        console.error(`Error ${context}:`, error);
        // In production, you might want to send errors to a logging service
    },
    
    displayError: (message, element) => {
        if (element) {
            element.innerHTML = `<div class="error">${message}</div>`;
        } else {
            toast.error(message);
        }
    },
    
    handleAsyncError: async (asyncFunction, fallbackMessage = 'אירעה שגיאה') => {
        try {
            return await asyncFunction();
        } catch (error) {
            errorHandler.log(error);
            toast.error(fallbackMessage);
            return null;
        }
    }
};

// Lazy Loading
const lazyLoading = {
    init: () => {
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
    }
};

// SEO Utilities
const seo = {
    updateTitle: (title) => {
        document.title = `${title} | ${siteSettings.clinicName}`;
    },
    
    updateMetaDescription: (description) => {
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'description';
            document.head.appendChild(meta);
        }
        meta.content = description;
    }
};

// Export utilities for use in other modules
window.utils = {
    deviceDetection,
    storage,
    dateUtils,
    validation,
    animations,
    toast,
    loading,
    api,
    navigation,
    performanceUtils,
    analytics,
    errorHandler,
    lazyLoading,
    seo
};
