// Medical TLV Calendar System - Advanced Appointment Booking
// Version: 3.0

// Medical TLV Calendar System - Advanced Appointment Booking
// Version: 3.0

const MedicalTLVCalendar = {
    currentDate: new Date(),
    selectedDate: null,
    selectedTime: null,
    availableSlots: {},
    bookedSlots: new Set(),
    
    // Time slots configuration
    timeSlots: [
        '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
        '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
        '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
        '17:00', '17:30', '18:00', '18:30'
    ],
    
    // Working days (0 = Sunday, 6 = Saturday)
    workingDays: [0, 1, 2, 3, 4, 5], // Sunday to Friday
    
    // Special hours for Friday
    fridaySlots: [
        '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
        '11:00', '11:30', '12:00', '12:30', '13:00', '13:30'
    ],
    
    // Initialize calendar
    init() {
        this.loadBookedSlots();
        this.generateAvailableSlots();
        this.renderCalendar();
        this.setupEventListeners();
        console.log('📅 Medical TLV Calendar initialized');
    },
    
    // Setup event listeners
    setupEventListeners() {
        // Calendar navigation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('calendar-prev')) {
                this.previousMonth();
            } else if (e.target.classList.contains('calendar-next')) {
                this.nextMonth();
            } else if (e.target.classList.contains('calendar-day')) {
                this.selectDate(e.target);
            } else if (e.target.classList.contains('time-slot')) {
                this.selectTime(e.target);
            }
        });
    },
    
    // Load booked slots from localStorage
    loadBookedSlots() {
        const saved = localStorage.getItem('medicaltlv_booked_slots');
        if (saved) {
            this.bookedSlots = new Set(JSON.parse(saved));
        }
        
        // Add some demo booked slots
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        
        this.bookedSlots.add(`${this.formatDate(today)}_09:00`);
        this.bookedSlots.add(`${this.formatDate(today)}_14:30`);
        this.bookedSlots.add(`${this.formatDate(tomorrow)}_10:00`);
        this.bookedSlots.add(`${this.formatDate(tomorrow)}_16:00`);
    },
    
    // Save booked slots to localStorage
    saveBookedSlots() {
        localStorage.setItem('medicaltlv_booked_slots', JSON.stringify([...this.bookedSlots]));
    },
    
    // Generate available slots for the month
    generateAvailableSlots() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        this.availableSlots = {};
        
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dateStr = this.formatDate(date);
            
            // Check if it's a working day
            if (this.workingDays.includes(date.getDay())) {
                // Use Friday slots for Friday, regular slots for other days
                const slots = date.getDay() === 5 ? this.fridaySlots : this.timeSlots;
                
                this.availableSlots[dateStr] = slots.filter(slot => {
                    const slotKey = `${dateStr}_${slot}`;
                    
                    // Check if slot is not booked
                    if (this.bookedSlots.has(slotKey)) {
                        return false;
                    }
                    
                    // Check if slot is not in the past
                    const slotDateTime = new Date(`${dateStr}T${slot}`);
                    const now = new Date();
                    
                    return slotDateTime > now;
                });
            }
        }
    },
    
    // Render calendar
    renderCalendar() {
        const calendarContainer = document.getElementById('calendar');
        if (!calendarContainer) return;
        
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        const monthNames = [
            'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
            'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'
        ];
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        let calendarHTML = `
            <div class="calendar-header flex justify-between items-center mb-4">
                <button class="calendar-prev btn-secondary p-2">
                    <i class="fas fa-chevron-right"></i>
                </button>
                <h3 class="text-xl font-bold">${monthNames[month]} ${year}</h3>
                <button class="calendar-next btn-secondary p-2">
                    <i class="fas fa-chevron-left"></i>
                </button>
            </div>
            
            <div class="calendar-weekdays grid grid-cols-7 gap-1 mb-2">
                <div class="text-center text-sm font-medium p-2">א'</div>
                <div class="text-center text-sm font-medium p-2">ב'</div>
                <div class="text-center text-sm font-medium p-2">ג'</div>
                <div class="text-center text-sm font-medium p-2">ד'</div>
                <div class="text-center text-sm font-medium p-2">ה'</div>
                <div class="text-center text-sm font-medium p-2">ו'</div>
                <div class="text-center text-sm font-medium p-2">ש'</div>
            </div>
            
            <div class="calendar-grid grid grid-cols-7 gap-1">
        `;
        
        // Generate calendar days
        const currentDate = new Date(startDate);
        for (let i = 0; i < 42; i++) {
            const dateStr = this.formatDate(currentDate);
            const isCurrentMonth = currentDate.getMonth() === month;
            const isToday = this.isToday(currentDate);
            const isSelected = this.selectedDate === dateStr;
            const hasSlots = this.availableSlots[dateStr] && this.availableSlots[dateStr].length > 0;
            const isPast = currentDate < new Date().setHours(0, 0, 0, 0);
            
            let dayClass = 'calendar-day text-center p-2 rounded cursor-pointer transition-all duration-200';
            
            if (!isCurrentMonth) {
                dayClass += ' text-gray-400 cursor-not-allowed';
            } else if (isPast) {
                dayClass += ' text-gray-400 cursor-not-allowed disabled';
            } else if (hasSlots) {
                dayClass += ' available bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200';
            } else {
                dayClass += ' text-gray-500 cursor-not-allowed';
            }
            
            if (isToday) {
                dayClass += ' ring-2 ring-blue-500';
            }
            
            if (isSelected) {
                dayClass += ' selected bg-blue-500 text-white';
            }
            
            // Add available slots indicator
            let indicator = '';
            if (hasSlots && isCurrentMonth && !isPast) {
                const slotsCount = this.availableSlots[dateStr].length;
                indicator = `<div class="text-xs text-green-600 font-bold">${slotsCount} פנוי</div>`;
            }
            
            calendarHTML += `
                <div class="${dayClass}" data-date="${dateStr}">
                    <div class="font-medium">${currentDate.getDate()}</div>
                    ${indicator}
                </div>
            `;
            
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        calendarHTML += '</div>';
        calendarContainer.innerHTML = calendarHTML;
        
        // Update time slots if a date is selected
        if (this.selectedDate) {
            this.renderTimeSlots();
        }
    },
    
    // Render time slots for selected date
    renderTimeSlots() {
        const timeSlotsContainer = document.getElementById('timeSlots');
        if (!timeSlotsContainer || !this.selectedDate) return;
        
        const slots = this.availableSlots[this.selectedDate] || [];
        
        if (slots.length === 0) {
            timeSlotsContainer.innerHTML = '<p class="text-center text-gray-500">אין תורים פנויים בתאריך זה</p>';
            return;
        }
        
        let slotsHTML = '';
        slots.forEach(slot => {
            const isSelected = this.selectedTime === slot;
            const slotClass = `time-slot p-2 border rounded text-center cursor-pointer transition-all duration-200 ${
                isSelected ? 'selected bg-blue-500 text-white border-blue-500' : 
                'hover:border-blue-400 hover:bg-blue-50'
            }`;
            
            slotsHTML += `
                <div class="${slotClass}" data-time="${slot}">
                    ${slot}
                </div>
            `;
        });
        
        timeSlotsContainer.innerHTML = slotsHTML;
    },
    
    // Select date
    selectDate(dayElement) {
        const dateStr = dayElement.dataset.date;
        
        // Check if date is available
        if (!this.availableSlots[dateStr] || this.availableSlots[dateStr].length === 0) {
            return;
        }
        
        // Remove previous selection
        document.querySelectorAll('.calendar-day.selected').forEach(el => {
            el.classList.remove('selected', 'bg-blue-500', 'text-white');
        });
        
        // Add selection to new date
        dayElement.classList.add('selected', 'bg-blue-500', 'text-white');
        
        this.selectedDate = dateStr;
        this.selectedTime = null; // Reset time selection
        
        // Update form field if exists
        const dateInput = document.querySelector('input[name="date"]');
        if (dateInput) {
            dateInput.value = dateStr;
        }
        
        // Render time slots
        this.renderTimeSlots();
        
        // Show success message
        this.showDateFeedback(`נבחר תאריך: ${this.formatDateHebrew(new Date(dateStr))}`);
    },
    
    // Select time
    selectTime(timeElement) {
        const timeStr = timeElement.dataset.time;
        
        // Remove previous selection
        document.querySelectorAll('.time-slot.selected').forEach(el => {
            el.classList.remove('selected', 'bg-blue-500', 'text-white', 'border-blue-500');
        });
        
        // Add selection to new time
        timeElement.classList.add('selected', 'bg-blue-500', 'text-white', 'border-blue-500');
        
        this.selectedTime = timeStr;
        
        // Show success message
        this.showDateFeedback(`נבחרה שעה: ${timeStr}`);
        
        // Auto-scroll to form or next step
        this.scrollToNextStep();
    },
    
    // Previous month
    previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.generateAvailableSlots();
        this.renderCalendar();
    },
    
    // Next month
    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.generateAvailableSlots();
        this.renderCalendar();
    },
    
    // Book appointment
    bookAppointment(appointmentData) {
        if (!this.selectedDate || !this.selectedTime) {
            if (window.MedicalTLVApp) {
                window.MedicalTLVApp.showNotification('אנא בחר תאריך ושעה', 'error');
            }
            return false;
        }
        
        const slotKey = `${this.selectedDate}_${this.selectedTime}`;
        
        // Check if slot is still available
        if (this.bookedSlots.has(slotKey)) {
            if (window.MedicalTLVApp) {
                window.MedicalTLVApp.showNotification('התור כבר תפוס, אנא בחר תור אחר', 'error');
            }
            return false;
        }
        
        // Book the slot
        this.bookedSlots.add(slotKey);
        this.saveBookedSlots();
        
        // Update available slots
        this.generateAvailableSlots();
        this.renderCalendar();
        
        // Create appointment object
        const appointment = {
            id: this.generateAppointmentId(),
            date: this.selectedDate,
            time: this.selectedTime,
            patient: appointmentData.name,
            phone: appointmentData.phone,
            treatment: appointmentData.treatment,
            notes: appointmentData.notes,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };
        
        // Save appointment
        this.saveAppointment(appointment);
        
        if (window.MedicalTLVApp) {
            window.MedicalTLVApp.showNotification(
                `התור נקבע בהצלחה ל-${this.formatDateHebrew(new Date(this.selectedDate))} בשעה ${this.selectedTime}`, 
                'success'
            );
        }
        
        // Reset selection
        this.selectedDate = null;
        this.selectedTime = null;
        
        return true;
    },
    
    // Save appointment to localStorage
    saveAppointment(appointment) {
        const appointments = this.getAppointments();
        appointments.push(appointment);
        localStorage.setItem('medicaltlv_appointments', JSON.stringify(appointments));
    },
    
    // Get all appointments
    getAppointments() {
        const saved = localStorage.getItem('medicaltlv_appointments');
        return saved ? JSON.parse(saved) : [];
    },
    
    // Generate unique appointment ID
    generateAppointmentId() {
        return 'apt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },
    
    // Format date for storage (YYYY-MM-DD)
    formatDate(date) {
        return date.toISOString().split('T')[0];
    },
    
    // Format date in Hebrew
    formatDateHebrew(date) {
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        
        const monthNames = [
            'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
            'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'
        ];
        
        return `${day} ב${monthNames[month - 1]} ${year}`;
    },
    
    // Check if date is today
    isToday(date) {
        const today = new Date();
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    },
    
    // Show date selection feedback
    showDateFeedback(message) {
        // Create or update feedback element
        let feedback = document.getElementById('dateFeedback');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.id = 'dateFeedback';
            feedback.className = 'mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center animate-fade-in-up';
            
            const calendar = document.getElementById('calendar');
            if (calendar && calendar.parentNode) {
                calendar.parentNode.insertBefore(feedback, calendar.nextSibling);
            }
        }
        
        feedback.textContent = message;
        feedback.classList.remove('opacity-0');
        feedback.classList.add('opacity-100');
        
        // Hide after 3 seconds
        setTimeout(() => {
            feedback.classList.remove('opacity-100');
            feedback.classList.add('opacity-0');
        }, 3000);
    },
    
    // Scroll to next step after time selection
    scrollToNextStep() {
        setTimeout(() => {
            const form = document.querySelector('#appointmentForm');
            if (form) {
                const notesField = form.querySelector('textarea[name="notes"]');
                if (notesField) {
                    notesField.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'center' 
                    });
                    notesField.focus();
                }
            }
        }, 500);
    },
    
    // Get available dates in range
    getAvailableDatesInRange(startDate, endDate) {
        const available = [];
        const current = new Date(startDate);
        
        while (current <= endDate) {
            const dateStr = this.formatDate(current);
            if (this.availableSlots[dateStr] && this.availableSlots[dateStr].length > 0) {
                available.push({
                    date: dateStr,
                    slots: this.availableSlots[dateStr].length,
                    firstSlot: this.availableSlots[dateStr][0],
                    lastSlot: this.availableSlots[dateStr][this.availableSlots[dateStr].length - 1]
                });
            }
            current.setDate(current.getDate() + 1);
        }
        
        return available;
    },
    
    // Get next available appointment
    getNextAvailable() {
        const today = new Date();
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);
        
        const available = this.getAvailableDatesInRange(today, nextWeek);
        return available.length > 0 ? available[0] : null;
    },
    
    // Cancel appointment
    cancelAppointment(appointmentId) {
        const appointments = this.getAppointments();
        const appointment = appointments.find(apt => apt.id === appointmentId);
        
        if (appointment) {
            // Remove from booked slots
            const slotKey = `${appointment.date}_${appointment.time}`;
            this.bookedSlots.delete(slotKey);
            this.saveBookedSlots();
            
            // Remove appointment
            const updatedAppointments = appointments.filter(apt => apt.id !== appointmentId);
            localStorage.setItem('medicaltlv_appointments', JSON.stringify(updatedAppointments));
            
            // Refresh calendar
            this.generateAvailableSlots();
            this.renderCalendar();
            
            if (window.MedicalTLVApp) {
                window.MedicalTLVApp.showNotification('התור בוטל בהצלחה', 'success');
            }
            
            return true;
        }
        
        return false;
    }
};

// Global functions
function initCalendar() {
    MedicalTLVCalendar.init();
}

function bookAppointment(formData) {
    return MedicalTLVCalendar.bookAppointment(formData);
}

function getNextAvailableSlot() {
    return MedicalTLVCalendar.getNextAvailable();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Auto-initialize if calendar container exists
    if (document.getElementById('calendar')) {
        MedicalTLVCalendar.init();
    }
});

// Export for other modules
window.MedicalTLVCalendar = MedicalTLVCalendar;
