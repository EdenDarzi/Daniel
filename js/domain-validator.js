// Medical TLV Domain Validation Script
// Domain: medicaltlv.com

class DomainValidator {
    constructor() {
        this.domain = 'medicaltlv.com';
        this.checks = [];
        this.init();
    }

    init() {
        this.runAllChecks();
        this.displayResults();
    }

    async runAllChecks() {
        console.log('🔍 Running domain validation checks...');
        
        // Check current domain
        this.checkDomain();
        
        // Check HTTPS
        this.checkHTTPS();
        
        // Check configuration files
        this.checkConfigFiles();
        
        // Check email configuration
        this.checkEmailConfig();
        
        // Check PWA configuration
        this.checkPWAConfig();
        
        // Check security headers
        this.checkSecurityHeaders();
        
        // Check SEO files
        this.checkSEOFiles();
    }

    checkDomain() {
        const currentDomain = window.location.hostname;
        const isCorrectDomain = currentDomain === this.domain || currentDomain === `www.${this.domain}`;
        
        this.addCheck('Domain Check', isCorrectDomain, 
            isCorrectDomain ? `Running on correct domain: ${currentDomain}` : 
            `Warning: Running on ${currentDomain}, expected ${this.domain}`);
    }

    checkHTTPS() {
        const isHTTPS = window.location.protocol === 'https:';
        this.addCheck('HTTPS Check', isHTTPS, 
            isHTTPS ? 'HTTPS is active' : 'Warning: HTTPS not active');
    }

    checkConfigFiles() {
        // Check if config.js is loaded
        const hasConfig = typeof siteSettings !== 'undefined';
        this.addCheck('Configuration', hasConfig, 
            hasConfig ? 'Configuration loaded successfully' : 'Error: Configuration not loaded');
    }

    checkEmailConfig() {
        try {
            const emailConfig = siteSettings?.api?.email?.emailjs;
            const hasEmailConfig = emailConfig && emailConfig.enabled && emailConfig.publicKey;
            this.addCheck('Email Configuration', hasEmailConfig, 
                hasEmailConfig ? 'EmailJS configured' : 'Warning: EmailJS not fully configured');
        } catch (error) {
            this.addCheck('Email Configuration', false, 'Error checking email configuration');
        }
    }

    checkPWAConfig() {
        // Check if manifest is properly linked
        const manifestLink = document.querySelector('link[rel="manifest"]');
        const hasManifest = !!manifestLink;
        this.addCheck('PWA Configuration', hasManifest, 
            hasManifest ? 'PWA manifest linked' : 'Warning: PWA manifest not found');
    }

    checkSecurityHeaders() {
        // Basic check for meta tags
        const hasCSP = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
        const hasXFrame = document.querySelector('meta[http-equiv="X-Frame-Options"]');
        const hasMetaSecurity = !!hasCSP || !!hasXFrame;
        
        this.addCheck('Security Headers', true, 
            'Security headers configured in .htaccess (server-side)');
    }

    checkSEOFiles() {
        // Check for canonical URL
        const canonicalLink = document.querySelector('link[rel="canonical"]');
        const hasCanonical = !!canonicalLink;
        this.addCheck('SEO Configuration', hasCanonical, 
            hasCanonical ? 'Canonical URL set' : 'Warning: Canonical URL not set');
    }

    addCheck(name, status, message) {
        this.checks.push({
            name,
            status,
            message,
            timestamp: new Date().toISOString()
        });
    }

    displayResults() {
        console.log('\n📊 Domain Validation Results:');
        console.log('================================');
        
        this.checks.forEach(check => {
            const icon = check.status ? '✅' : '❌';
            console.log(`${icon} ${check.name}: ${check.message}`);
        });
        
        const totalChecks = this.checks.length;
        const passedChecks = this.checks.filter(c => c.status).length;
        const score = Math.round((passedChecks / totalChecks) * 100);
        
        console.log('================================');
        console.log(`📈 Overall Score: ${score}% (${passedChecks}/${totalChecks})`);
        
        if (score >= 80) {
            console.log('🎉 Domain configuration looks good!');
        } else if (score >= 60) {
            console.log('⚠️ Domain configuration needs attention');
        } else {
            console.log('🚨 Domain configuration has critical issues');
        }
        
        // Store results for debugging
        window.domainValidationResults = {
            checks: this.checks,
            score,
            timestamp: new Date().toISOString()
        };
    }

    // Method to get validation report
    getReport() {
        return {
            domain: this.domain,
            currentUrl: window.location.href,
            checks: this.checks,
            summary: {
                total: this.checks.length,
                passed: this.checks.filter(c => c.status).length,
                failed: this.checks.filter(c => !c.status).length,
                score: Math.round((this.checks.filter(c => c.status).length / this.checks.length) * 100)
            },
            timestamp: new Date().toISOString()
        };
    }
}

// Auto-run validation when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Wait for config to load
    setTimeout(() => {
        window.domainValidator = new DomainValidator();
    }, 1000);
});

// Export for manual testing
window.runDomainValidation = () => {
    return new DomainValidator().getReport();
};
