// Medical TLV - Language Debugging Helper
// This file helps debug language switching issues

// Debug function to check translations
function debugTranslations() {
    console.log('🔍 === Translation Debug Report ===');
    
    // Check if translation objects exist
    console.log('📝 translations object exists:', typeof translations !== 'undefined');
    console.log('📝 window.translations exists:', typeof window.translations !== 'undefined');
    
    if (typeof translations !== 'undefined') {
        console.log('📊 Available languages in translations:', Object.keys(translations));
        console.log('📊 Hebrew translations count:', Object.keys(translations.he || {}).length);
        console.log('📊 English translations count:', Object.keys(translations.en || {}).length);
        
        // Show sample translations
        if (translations.he) {
            console.log('📝 Sample Hebrew translations:');
            Object.keys(translations.he).slice(0, 5).forEach(key => {
                console.log(`  ${key}: ${translations.he[key]}`);
            });
        }
    }
    
    // Check elements with data-translate
    const translateElements = document.querySelectorAll('[data-translate]');
    console.log('🏷️ Elements with data-translate:', translateElements.length);
    
    // Check current app state
    if (window.MedicalTLVApp) {
        console.log('📱 Current language:', window.MedicalTLVApp.currentLanguage);
        console.log('⚙️ App settings:', window.MedicalTLVApp.settings);
    }
    
    console.log('🔍 === End Debug Report ===');
}

// Test language switching
function testLanguageSwitch(lang = 'en') {
    console.log(`🧪 Testing language switch to: ${lang}`);
    
    if (window.MedicalTLVApp && window.MedicalTLVApp.changeLanguage) {
        window.MedicalTLVApp.changeLanguage(lang);
    } else {
        console.error('❌ MedicalTLVApp.changeLanguage not found');
    }
}

// Check translation for specific key
function checkTranslation(key, lang = 'he') {
    console.log(`🔍 Checking translation for "${key}" in ${lang}:`);
    
    const sources = [
        window.translations,
        translations
    ].filter(Boolean);
    
    sources.forEach((source, index) => {
        if (source && source[lang] && source[lang][key]) {
            console.log(`  Source ${index + 1}: ${source[lang][key]}`);
        } else {
            console.log(`  Source ${index + 1}: ❌ Not found`);
        }
    });
}

// Test functions for debugging
window.testFormSubmission = function() {
    console.log('🧪 Testing form submission...');
    
    const testData = {
        name: 'בדיקה טסט',
        phone: '0501234567',
        email: 'test@test.com',
        treatment: 'השתלות שיניים',
        date: '2025-07-15',
        time: '10:00',
        notes: 'זה טסט של המערכת'
    };
    
    console.log('📋 Test data:', testData);
    
    if (window.MedicalTLVApp) {
        // Test WhatsApp sending
        console.log('📱 Testing WhatsApp...');
        window.MedicalTLVApp.sendAppointmentRequest(testData);
        
        // Test email sending
        console.log('📧 Testing Email...');
        window.MedicalTLVApp.sendEmailRequest(testData);
        
        // Test Google Sheets
        console.log('📊 Testing Google Sheets...');
        window.MedicalTLVApp.sendToGoogleSheets(testData);
        
        console.log('✅ All tests completed - check console and your devices');
    } else {
        console.error('❌ MedicalTLVApp not found');
    }
};

// Test treatment conversion
window.testTreatmentConversion = function() {
    console.log('🧪 Testing treatment conversion...');
    
    const treatmentNames = {
        'implants': 'השתלות שיניים',
        'whitening': 'הלבנת שיניים',
        'orthodontics': 'יישור שיניים',
        'crowns': 'כתרים ועטרות',
        'root-canal': 'טיפולי שורש',
        'cleaning': 'ניקוי שיניים',
        'consultation': 'ייעוץ ראשוני'
    };
    
    console.log('🔍 Treatment mapping:');
    Object.entries(treatmentNames).forEach(([key, value]) => {
        console.log(`  ${key} → ${value}`);
    });
    
    // Test with form values
    const testValues = ['implants', 'whitening', 'orthodontics'];
    testValues.forEach(value => {
        const converted = treatmentNames[value] || value;
        console.log(`📝 ${value} converts to: ${converted}`);
    });
};

// Expose debug functions globally
window.debugTranslations = debugTranslations;
window.testLanguageSwitch = testLanguageSwitch;
window.checkTranslation = checkTranslation;

console.log('🛠️ Language debug tools loaded. Use:');
console.log('   debugTranslations() - Full debug report');
console.log('   testLanguageSwitch("en") - Test switching to English');
console.log('   checkTranslation("home", "en") - Check specific translation');
console.log('   testFormSubmission() - Test complete form flow');
console.log('   testTreatmentConversion() - Test treatment name conversion');

// Additional global testing functions
window.testCurrentIssues = function() {
    console.log('🧪 === Testing Current Issues ===');
    
    // Test 1: Language switching
    console.log('🌐 Testing language switching...');
    if (window.MedicalTLVApp && window.MedicalTLVApp.changeLanguage) {
        console.log('✅ changeLanguage function available');
        
        // Test translation availability
        if (window.translations) {
            console.log('✅ Translations available globally');
            console.log('📊 Available languages:', Object.keys(window.translations));
        } else {
            console.log('❌ Translations not available globally');
        }
    } else {
        console.log('❌ changeLanguage function not available');
    }
    
    // Test 2: Form validation 
    console.log('📝 Testing form validation...');
    const form = document.getElementById('appointmentForm');
    if (form) {
        console.log('✅ Appointment form found');
        
        // Check if treatment select has options
        const treatmentSelect = form.querySelector('select[name="treatment"]');
        if (treatmentSelect) {
            console.log('✅ Treatment select found');
            console.log('📋 Treatment options:', treatmentSelect.options.length);
            for (let i = 0; i < treatmentSelect.options.length; i++) {
                const option = treatmentSelect.options[i];
                console.log(`  ${option.value}: ${option.text}`);
            }
        } else {
            console.log('❌ Treatment select not found');
        }
    } else {
        console.log('❌ Appointment form not found');
    }
    
    // Test 3: Email functionality
    console.log('📧 Testing email functionality...');
    if (window.MedicalTLVApp && window.MedicalTLVApp.sendEmailRequest) {
        console.log('✅ sendEmailRequest function available');
    } else {
        console.log('❌ sendEmailRequest function not available');
    }
    
    // Test 4: Google Sheets setup
    console.log('📊 Testing Google Sheets setup...');
    if (window.MedicalTLVApp && window.MedicalTLVApp.sendToGoogleSheets) {
        console.log('✅ sendToGoogleSheets function available');
        console.log('⚠️ Check console when submitting form to see Google Sheets status');
    } else {
        console.log('❌ sendToGoogleSheets function not available');
    }
    
    console.log('🧪 === Testing Complete ===');
};

window.fixLanguageSwitching = function() {
    console.log('🔧 Attempting to fix language switching...');
    
    // Ensure translations are exposed globally
    if (typeof translations !== 'undefined' && !window.translations) {
        window.translations = translations;
        console.log('✅ Exposed translations globally');
    }
    
    // Re-initialize language selector
    if (window.MedicalTLVApp && window.MedicalTLVApp.setupLanguageSelector) {
        window.MedicalTLVApp.setupLanguageSelector();
        console.log('✅ Re-initialized language selector');
    }
    
    // Test language switch
    if (window.MedicalTLVApp && window.MedicalTLVApp.changeLanguage) {
        console.log('🧪 Testing language switch to English...');
        window.MedicalTLVApp.changeLanguage('en');
        
        setTimeout(() => {
            console.log('🧪 Testing language switch back to Hebrew...');
            window.MedicalTLVApp.changeLanguage('he');
        }, 2000);
    }
};

window.simulateFormSubmission = function() {
    console.log('🧪 Simulating form submission...');
    
    const form = document.getElementById('appointmentForm');
    if (!form) {
        console.log('❌ Form not found');
        return;
    }
    
    // Fill form with test data
    const nameField = form.querySelector('input[name="name"]');
    const phoneField = form.querySelector('input[name="phone"]');
    const emailField = form.querySelector('input[name="email"]');
    const treatmentField = form.querySelector('select[name="treatment"]');
    const notesField = form.querySelector('textarea[name="notes"]');
    
    if (nameField) nameField.value = 'Test User';
    if (phoneField) phoneField.value = '0501234567';
    if (emailField) emailField.value = 'test@test.com';
    if (treatmentField) treatmentField.value = 'implants';
    if (notesField) notesField.value = 'This is a test submission';
    
    console.log('✅ Form filled with test data');
    console.log('📝 Now submit the form to test the flow');
};

console.log('🛠️ Additional testing functions loaded:');
console.log('   testCurrentIssues() - Test all current issues');
console.log('   fixLanguageSwitching() - Attempt to fix language switching');
console.log('   simulateFormSubmission() - Fill form with test data');
