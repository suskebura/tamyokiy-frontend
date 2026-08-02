// js/script.js - COMPLETE UPDATED WITH B2B LINKS & ALL FEATURES

// ============================================================
// ✅ AOS Fallback
// ============================================================
if (typeof AOS === 'undefined') {
    window.AOS = {
        init: function(options) { console.log('🔄 AOS fallback: init called'); },
        refresh: function() { console.log('🔄 AOS fallback: refresh called'); }
    };
    console.log('✅ AOS fallback initialized');
}

try {
    AOS.init({ duration: 800, once: true });
    console.log('✅ AOS initialized');
} catch (e) {
    console.log('⚠️ AOS init error:', e.message);
}

// ============================================================
// ✅ BACKEND API URL
// ============================================================
// API_BASE_URL is defined in js/config.js (loaded in the <head>).
// The fallback below keeps this file functional even if config.js
// has not been loaded on a particular page.
const API_BASE_URL = window.API_BASE_URL || 'https://tamyokiy-backend.onrender.com/api';

// ============================================================
// 🌐 AUTO-ADD data-i18n ATTRIBUTES TO ALL PAGES
// ============================================================

function autoAddTranslationAttributes() {
    console.log('🔵 Auto-adding data-i18n attributes...');
    
    // ============================================================
    // 📝 MAPPING: Element Text → Translation Key
    // ============================================================
    const translationMap = [
        // Navigation
        { selector: 'a:contains("Home")', key: 'home' },
        { selector: 'a:contains("About")', key: 'about' },
        { selector: 'a:contains("Services")', key: 'services' },
        { selector: 'a:contains("Contact")', key: 'contact' },
        { selector: 'a:contains("Track")', key: 'track' },
        { selector: 'a:contains("Dashboard")', key: 'dashboard' },
        { selector: 'a:contains("Profile")', key: 'profile' },
        { selector: 'a:contains("Login")', key: 'login' },
        { selector: 'a:contains("Logout")', key: 'logout' },
        { selector: 'a:contains("Register")', key: 'register' },
        { selector: 'a:contains("Live Tracking")', key: 'live_tracking' },
        { selector: 'a:contains("GPS Tracker")', key: 'gps_tracker' },
        { selector: 'a:contains("GPS Map")', key: 'gps_map' },
        { selector: 'a:contains("Fleet")', key: 'fleet' },
        { selector: 'a:contains("Tickets")', key: 'tickets' },
        { selector: 'a:contains("Support")', key: 'support' },
        { selector: 'a:contains("Warehouse")', key: 'warehouse' },
        { selector: 'a:contains("Inventory")', key: 'inventory' },
        { selector: 'a:contains("Routes")', key: 'routes' },
        { selector: 'a:contains("My Routes")', key: 'my_routes' },
        { selector: 'a:contains("Create Route")', key: 'create_route' },
        { selector: 'a:contains("Carbon")', key: 'carbon' },
        { selector: 'a:contains("Offset")', key: 'offset' },
        { selector: 'a:contains("Webhooks")', key: 'webhooks' },
        { selector: 'a:contains("Security")', key: 'security' },
        { selector: 'a:contains("Sentiment")', key: 'sentiment' },
        { selector: 'a:contains("Forecast")', key: 'forecast' },
        { selector: 'a:contains("Revenue Forecast")', key: 'revenue_forecast' },
        { selector: 'a:contains("Capacity Forecast")', key: 'capacity_forecast' },
        { selector: 'a:contains("Live Dashboard")', key: 'live_dashboard' },
        { selector: 'a:contains("Admin")', key: 'admin' },
        // B2B Links
        { selector: 'a:contains("Bulk Upload")', key: 'bulk_upload' },
        { selector: 'a:contains("Recurring")', key: 'recurring_shipments' },
        { selector: 'a:contains("Returns")', key: 'returns' },
        { selector: 'a:contains("Insurance")', key: 'insurance' },
        // Headings
        { selector: 'h1:contains("Dashboard")', key: 'dashboard_title' },
        { selector: 'h1:contains("Welcome")', key: 'welcome' },
        { selector: 'h1:contains("Welcome Back")', key: 'welcome_back' },
        { selector: 'h2:contains("Shipments")', key: 'shipments' },
        { selector: 'h2:contains("Payment")', key: 'payment' },
        { selector: 'h2:contains("Invoices")', key: 'invoices' },
        { selector: 'h2:contains("Profile")', key: 'profile_title' },
        { selector: 'h2:contains("Contact")', key: 'contact_title' },
        { selector: 'h2:contains("Support")', key: 'support_title' },
        { selector: 'h2:contains("Fleet")', key: 'fleet_title' },
        { selector: 'h2:contains("Warehouse")', key: 'warehouse_title' },
        { selector: 'h2:contains("Routes")', key: 'routes_title' },
        { selector: 'h2:contains("Tracking")', key: 'tracking_title' },
        { selector: 'h2:contains("Carbon Footprint")', key: 'carbon_title' },
        { selector: 'h2:contains("Notifications")', key: 'notifications_title' },
        { selector: 'h2:contains("Statistics")', key: 'statistics_title' },
        { selector: 'h2:contains("Recent Activity")', key: 'recent_activity' },
        { selector: 'h2:contains("Quick Actions")', key: 'quick_actions' },
        // Buttons
        { selector: 'button:contains("Create Shipment")', key: 'create_shipment' },
        { selector: 'button:contains("Pay Now")', key: 'pay_now' },
        { selector: 'button:contains("Track")', key: 'track' },
        { selector: 'button:contains("Submit")', key: 'submit' },
        { selector: 'button:contains("Save")', key: 'save' },
        { selector: 'button:contains("Cancel")', key: 'cancel' },
        { selector: 'button:contains("Delete")', key: 'delete' },
        { selector: 'button:contains("Edit")', key: 'edit' },
        { selector: 'button:contains("View")', key: 'view' },
        { selector: 'button:contains("Refresh")', key: 'refresh' },
        { selector: 'button:contains("Export")', key: 'export' },
        { selector: 'button:contains("Import")', key: 'import' },
        { selector: 'button:contains("Login")', key: 'login' },
        { selector: 'button:contains("Register")', key: 'register' },
        { selector: 'button:contains("Logout")', key: 'logout' },
        { selector: 'button:contains("Proceed to Payment")', key: 'proceed_payment' },
        { selector: 'button:contains("Continue")', key: 'continue' },
        { selector: 'button:contains("Back")', key: 'back' },
        { selector: 'button:contains("Next")', key: 'next' },
        { selector: 'button:contains("Finish")', key: 'finish' },
        { selector: 'button:contains("Apply")', key: 'apply' },
        { selector: 'button:contains("Reset")', key: 'reset' },
        { selector: 'button:contains("Generate")', key: 'generate' },
        { selector: 'button:contains("Download")', key: 'download' },
        { selector: 'button:contains("Upload")', key: 'upload' },
        { selector: 'button:contains("Print")', key: 'print' },
        { selector: 'button:contains("Send")', key: 'send' },
        { selector: 'button:contains("Reply")', key: 'reply' },
        { selector: 'button:contains("Assign")', key: 'assign' },
        { selector: 'button:contains("Complete")', key: 'complete' },
        { selector: 'button:contains("Close")', key: 'close' },
        // Labels
        { selector: 'label:contains("Sender Name")', key: 'sender_name' },
        { selector: 'label:contains("Sender Address")', key: 'sender_address' },
        { selector: 'label:contains("Receiver Name")', key: 'receiver_name' },
        { selector: 'label:contains("Receiver Address")', key: 'receiver_address' },
        { selector: 'label:contains("Weight")', key: 'weight' },
        { selector: 'label:contains("Service Type")', key: 'service_type' },
        { selector: 'label:contains("Tracking Number")', key: 'tracking_number' },
        { selector: 'label:contains("Amount")', key: 'amount' },
        { selector: 'label:contains("Status")', key: 'status' },
        { selector: 'label:contains("Driver")', key: 'driver' },
        { selector: 'label:contains("Payment Method")', key: 'payment_method' },
        { selector: 'label:contains("Card Number")', key: 'card_number' },
        { selector: 'label:contains("Card Holder")', key: 'card_holder' },
        { selector: 'label:contains("Expiry Date")', key: 'expiry_date' },
        { selector: 'label:contains("CVV")', key: 'cvv' },
        { selector: 'label:contains("Shipping Option")', key: 'shipping_option' },
        { selector: 'label:contains("Email")', key: 'email' },
        { selector: 'label:contains("Phone")', key: 'phone' },
        { selector: 'label:contains("Address")', key: 'address' },
        { selector: 'label:contains("City")', key: 'city' },
        { selector: 'label:contains("Country")', key: 'country' },
        { selector: 'label:contains("Postal Code")', key: 'postal_code' },
        { selector: 'label:contains("Company")', key: 'company' },
        { selector: 'label:contains("Password")', key: 'password' },
        { selector: 'label:contains("Confirm Password")', key: 'confirm_password' },
        { selector: 'label:contains("Role")', key: 'role' },
        { selector: 'label:contains("Date")', key: 'date' },
        { selector: 'label:contains("Time")', key: 'time' },
        { selector: 'label:contains("Description")', key: 'description' },
        { selector: 'label:contains("Notes")', key: 'notes' },
        { selector: 'label:contains("Comments")', key: 'comments' },
        { selector: 'label:contains("Rating")', key: 'rating' },
        // Placeholders
        { selector: 'input[placeholder*="Enter tracking"]', key: 'enter_tracking', attr: 'placeholder' },
        { selector: 'input[placeholder*="Search"]', key: 'search', attr: 'placeholder' },
        { selector: 'input[placeholder*="Search..."]', key: 'search', attr: 'placeholder' },
        { selector: 'input[placeholder*="Name"]', key: 'enter_name', attr: 'placeholder' },
        { selector: 'input[placeholder*="Email"]', key: 'enter_email', attr: 'placeholder' },
        { selector: 'input[placeholder*="Phone"]', key: 'enter_phone', attr: 'placeholder' },
        { selector: 'input[placeholder*="Address"]', key: 'enter_address', attr: 'placeholder' },
        { selector: 'input[placeholder*="City"]', key: 'enter_city', attr: 'placeholder' },
        { selector: 'input[placeholder*="Country"]', key: 'enter_country', attr: 'placeholder' },
        { selector: 'input[placeholder*="Password"]', key: 'enter_password', attr: 'placeholder' },
        { selector: 'input[placeholder*="Confirm"]', key: 'confirm_password', attr: 'placeholder' },
        { selector: 'textarea[placeholder*="Description"]', key: 'enter_description', attr: 'placeholder' },
        { selector: 'textarea[placeholder*="Notes"]', key: 'enter_notes', attr: 'placeholder' },
        { selector: 'textarea[placeholder*="Comments"]', key: 'enter_comments', attr: 'placeholder' },
        { selector: 'input[placeholder*="Amount"]', key: 'enter_amount', attr: 'placeholder' },
        { selector: 'input[placeholder*="Weight"]', key: 'enter_weight', attr: 'placeholder' },
        { selector: 'input[placeholder*="Card Number"]', key: 'enter_card_number', attr: 'placeholder' },
        { selector: 'input[placeholder*="MM/YY"]', key: 'expiry_date', attr: 'placeholder' },
        { selector: 'input[placeholder*="CVV"]', key: 'cvv', attr: 'placeholder' },
        // Footer
        { selector: '.footer-slogan', key: 'footer_slogan' },
        { selector: 'footer p:contains("TAMYOKIY Logistics")', key: 'footer_text' },
        { selector: 'a:contains("Terms")', key: 'terms' },
        { selector: 'a:contains("Privacy")', key: 'privacy' },
        { selector: 'a:contains("Refund")', key: 'refund' },
        { selector: 'a:contains("Cookies")', key: 'cookies' },
        { selector: 'a:contains("Data Retention")', key: 'data_retention' },
        { selector: 'a:contains("Terms of Service")', key: 'terms_of_service' },
        { selector: 'a:contains("Privacy Policy")', key: 'privacy_policy' },
        { selector: 'a:contains("Refund Policy")', key: 'refund_policy' },
        { selector: 'a:contains("Cookie Policy")', key: 'cookie_policy' },
        // Table Headers
        { selector: 'th:contains("Tracking")', key: 'tracking' },
        { selector: 'th:contains("Sender")', key: 'sender' },
        { selector: 'th:contains("Receiver")', key: 'receiver' },
        { selector: 'th:contains("Status")', key: 'status' },
        { selector: 'th:contains("Amount")', key: 'amount' },
        { selector: 'th:contains("Date")', key: 'date' },
        { selector: 'th:contains("Actions")', key: 'actions' },
        { selector: 'th:contains("Driver")', key: 'driver' },
        { selector: 'th:contains("Weight")', key: 'weight' },
        { selector: 'th:contains("Service")', key: 'service' },
        // Other Common Elements
        { selector: '.section-title:contains("Overview")', key: 'overview' },
        { selector: '.section-title:contains("Summary")', key: 'summary' },
        { selector: '.section-title:contains("Details")', key: 'details' },
        { selector: '.section-title:contains("History")', key: 'history' },
        { selector: '.section-title:contains("Reports")', key: 'reports' },
        { selector: '.section-title:contains("Analytics")', key: 'analytics' },
        { selector: '.card-title:contains("Info")', key: 'info' },
        { selector: '.card-title:contains("Total")', key: 'total' },
        { selector: '.card-title:contains("Pending")', key: 'pending' },
        { selector: '.card-title:contains("Completed")', key: 'completed' },
        { selector: '.card-title:contains("Revenue")', key: 'revenue' },
        { selector: '.card-title:contains("Deliveries")', key: 'deliveries' },
        { selector: '.card-title:contains("Rating")', key: 'rating' },
        // Status Messages
        { selector: '.status-pending', key: 'status_pending' },
        { selector: '.status-picked-up', key: 'status_picked_up' },
        { selector: '.status-in-transit', key: 'status_in_transit' },
        { selector: '.status-out-for-delivery', key: 'status_out_for_delivery' },
        { selector: '.status-delivered', key: 'status_delivered' },
        { selector: '.status-failed', key: 'status_failed' },
        { selector: '.status-cancelled', key: 'status_cancelled' },
    ];
    
    // ============================================================
    // 🔧 HELPER: Get elements by text content
    // ============================================================
    function getElementsByText(selector, text) {
        const allElements = document.querySelectorAll(selector);
        const result = [];
        allElements.forEach(el => {
            if (el.textContent && el.textContent.trim() === text) {
                result.push(el);
            }
        });
        return result;
    }
    
    // ============================================================
    // 📝 APPLY DATA-I18N ATTRIBUTES
    // ============================================================
    let count = 0;
    translationMap.forEach(item => {
        const selector = item.selector;
        const key = item.key;
        const attr = item.attr || 'textContent';
        
        if (selector.includes(':contains(')) {
            const parts = selector.split(':contains(');
            const tag = parts[0] || '*';
            const text = parts[1].replace(/['")]/g, '').trim();
            
            const elements = getElementsByText(tag, text);
            elements.forEach(el => {
                if (!el.hasAttribute('data-i18n')) {
                    el.setAttribute('data-i18n', key);
                    count++;
                    console.log(`✅ Added data-i18n="${key}" to "${text}"`);
                }
            });
        } else {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                if (!el.hasAttribute('data-i18n')) {
                    el.setAttribute('data-i18n', key);
                    count++;
                    console.log(`✅ Added data-i18n="${key}" to ${selector}`);
                }
            });
        }
    });
    
    console.log(`✅ Auto-add data-i18n complete! Added ${count} attributes.`);
}

// ============================================================
// 🔗 ADD LEGAL LINKS TO FOOTER - DYNAMIC
// ============================================================

function addLegalLinksToFooter() {
    setTimeout(function() {
        const footer = document.querySelector('footer');
        if (!footer) {
            console.log('⚠️ Footer not found, will retry...');
            setTimeout(addLegalLinksToFooter, 1000);
            return;
        }

        if (footer.querySelector('.legal-links')) {
            console.log('✅ Legal links already exist in footer');
            return;
        }

        const legalDiv = document.createElement('div');
        legalDiv.className = 'legal-links';
        legalDiv.style.cssText = `
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 16px 24px;
            padding: 20px 0 10px 0;
            border-top: 1px solid rgba(212, 175, 55, 0.1);
            margin-top: 15px;
        `;

        const legalPages = [
            { name: 'Terms of Service', url: 'terms.html', icon: 'fa-file-contract' },
            { name: 'Privacy Policy', url: 'privacy.html', icon: 'fa-lock' },
            { name: 'Refund Policy', url: 'refund.html', icon: 'fa-hand-holding-usd' },
            { name: 'Cookie Policy', url: 'cookie-policy.html', icon: 'fa-cookie-bite' },
            { name: 'Data Retention', url: 'data-retention.html', icon: 'fa-database' }
        ];

        legalDiv.innerHTML = legalPages.map(page => `
            <a href="${page.url}" data-i18n="${page.name.toLowerCase().replace(/ /g, '_')}" style="
                color: #888;
                text-decoration: none;
                font-size: 0.75rem;
                transition: all 0.3s ease;
                display: inline-flex;
                align-items: center;
                gap: 6px;
            " onmouseover="this.style.color='#D4AF37'" onmouseout="this.style.color='#888'">
                <i class="fas ${page.icon}" style="font-size: 0.7rem;"></i>
                ${page.name}
            </a>
        `).join('');

        const footerContent = footer.querySelector('.footer-slogan') || 
                             footer.querySelector('p') || 
                             footer.firstChild;

        if (footerContent) {
            footer.insertBefore(legalDiv, footerContent.nextSibling);
            console.log('✅ Legal links added to footer!');
        } else {
            footer.appendChild(legalDiv);
            console.log('✅ Legal links appended to footer!');
        }

    }, 500);
}

// ============================================================
// 🍪 COOKIE CONSENT BANNER
// ============================================================

function initCookieConsent() {
    const consent = localStorage.getItem('cookieConsent');
    
    if (consent) {
        console.log('🍪 Cookie consent already given:', consent);
        return;
    }

    if (document.getElementById('cookieConsentBanner')) return;

    const banner = document.createElement('div');
    banner.id = 'cookieConsentBanner';
    banner.style.cssText = `
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: rgba(5, 5, 10, 0.98);
        backdrop-filter: blur(20px);
        border-top: 1px solid rgba(212, 175, 55, 0.2);
        padding: 18px 24px;
        z-index: 99999;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        box-shadow: 0 -10px 40px rgba(0,0,0,0.5);
        font-family: 'Inter', sans-serif;
        animation: slideUpBanner 0.5s ease;
    `;

    banner.innerHTML = `
        <div style="flex: 1; min-width: 200px;">
            <div style="color: #D4AF37; font-weight: 700; font-size: 0.95rem; margin-bottom: 3px;">
                <i class="fas fa-cookie-bite"></i> <span data-i18n="cookie_title">We Value Your Privacy</span>
            </div>
            <div style="color: #b0b0b0; font-size: 0.8rem; line-height: 1.5;">
                <span data-i18n="cookie_message">We use cookies to enhance your experience.</span>
                <a href="cookie-policy.html" style="color: #D4AF37; text-decoration: underline;" data-i18n="learn_more">Learn More</a>
            </div>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button onclick="acceptAllCookies()" style="
                background: linear-gradient(135deg, #D4AF37, #FFD700);
                color: #050505;
                border: none;
                padding: 8px 22px;
                border-radius: 40px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.85rem;
            " data-i18n="accept_all">Accept All</button>
            <button onclick="rejectCookies()" style="
                background: transparent;
                color: #888;
                border: 1px solid rgba(255,255,255,0.1);
                padding: 8px 22px;
                border-radius: 40px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 0.85rem;
            " data-i18n="reject">Reject</button>
        </div>
    `;

    document.body.appendChild(banner);

    if (!document.getElementById('cookieStyles')) {
        const style = document.createElement('style');
        style.id = 'cookieStyles';
        style.textContent = `
            @keyframes slideUpBanner {
                from { transform: translateY(100%); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            @keyframes slideDownBanner {
                from { transform: translateY(0); opacity: 1; }
                to { transform: translateY(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

window.acceptAllCookies = function() {
    localStorage.setItem('cookieConsent', 'all');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    hideConsentBanner();
    if (typeof showToast === 'function') {
        showToast('🍪 Cookie preferences saved!', 'success');
    } else {
        console.log('🍪 Cookie preferences saved!');
    }
};

window.rejectCookies = function() {
    localStorage.setItem('cookieConsent', 'rejected');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    hideConsentBanner();
    if (typeof showToast === 'function') {
        showToast('🍪 Only essential cookies enabled', 'info');
    } else {
        console.log('🍪 Only essential cookies enabled');
    }
};

function hideConsentBanner() {
    const banner = document.getElementById('cookieConsentBanner');
    if (banner) {
        banner.style.animation = 'slideDownBanner 0.3s ease';
        setTimeout(() => banner.remove(), 300);
    }
}

// ============================================================
// MOUSE GLOW EFFECT
// ============================================================
const glow = document.getElementById("mouseGlow");
if (glow) {
    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}

// ============================================================
// FLOATING PARTICLES
// ============================================================
const particlesContainer = document.getElementById("particles");
if (particlesContainer) {
    for (let i = 0; i < 60; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");
        const size = Math.random() * 5 + 2;
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = Math.random() * 100 + "%";
        p.style.animationDuration = Math.random() * 10 + 5 + "s";
        p.style.animationDelay = Math.random() * 10 + "s";
        particlesContainer.appendChild(p);
    }
}

// ============================================================
// TYPEWRITER EFFECT
// ============================================================
const typewriterEl = document.getElementById("typewriter");
if (typewriterEl) {
    const phrase = "Delivering Confidence. Driving Success. Connecting The Future.";
    let index = 0;
    function typeWriter() {
        if (index < phrase.length) {
            typewriterEl.innerHTML += phrase.charAt(index);
            index++;
            setTimeout(typeWriter, 70);
        }
    }
    typeWriter();
}

// ============================================================
// ANIMATED COUNTERS
// ============================================================
const counters = [
    { id: "stat1", target: 99.9, suffix: "%", isFloat: true },
    { id: "stat2", target: 24, suffix: "/7", isFloat: false },
    { id: "stat3", target: 150, suffix: "+", isFloat: false },
    { id: "stat4", target: 100, suffix: "%", isFloat: false }
];
let counted = false;

function startCounters() {
    if (counted) return;
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        counted = true;
        counters.forEach(c => {
            let current = 0;
            const target = c.target;
            const step = target / 50;
            const elem = document.getElementById(c.id);
            if (!elem) return;
            const interval = setInterval(() => {
                if (c.isFloat) current += step;
                else current += Math.ceil(step);
                if (current >= target) {
                    elem.innerText = (c.isFloat ? target.toFixed(1) : Math.floor(target)) + c.suffix;
                    clearInterval(interval);
                } else {
                    elem.innerText = (c.isFloat ? current.toFixed(1) : Math.floor(current)) + c.suffix;
                }
            }, 25);
        });
    }
}

window.addEventListener("scroll", startCounters);
startCounters();

// ============================================================
// HONESTY METER ANIMATION
// ============================================================
const meterFill = document.querySelector('.meter-fill');
if (meterFill) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                meterFill.style.animation = "fillBar 2s ease-out";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    observer.observe(meterFill);
}

// ============================================================
// ACTIVE NAVIGATION LINK
// ============================================================
const currentPage = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
    }
});

// ============================================================
// SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #D4AF37, #FFD700)' : 'linear-gradient(135deg, #dc3545, #c82333)'};
        color: ${type === 'success' ? '#050505' : '#fff'};
        padding: 15px 25px;
        border-radius: 10px;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================================
// ESCAPE HTML
// ============================================================
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// ============================================================
// FORMAT NOTIFICATION TIME
// ============================================================
function formatNotificationTime(date) {
    const diff = new Date() - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return `${days} day${days > 1 ? 's' : ''} ago`;
}

// ============================================================
// GLOBAL NOTIFICATION FUNCTIONS
// ============================================================
async function loadNotifications() {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    try {
        const res = await fetch(`${API_BASE_URL}/notifications`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        const badge = document.getElementById('notificationBadge');
        if (badge && data.unreadCount > 0) {
            badge.style.display = 'inline-block';
            badge.innerText = data.unreadCount > 99 ? '99+' : data.unreadCount;
        } else if (badge) {
            badge.style.display = 'none';
        }
        
        const list = document.getElementById('notificationList');
        if (list) {
            if (data.notifications.length === 0) {
                list.innerHTML = '<p style="text-align:center; padding:20px;" data-i18n="no_notifications">No notifications</p>';
                return;
            }
            
            list.innerHTML = data.notifications.map(n => `
                <div class="notification-item ${!n.isRead ? 'unread' : ''}" onclick="markAsRead('${n._id}')">
                    <div class="notification-title">${escapeHtml(n.title)}</div>
                    <div class="notification-message">${escapeHtml(n.message)}</div>
                    <div class="notification-time">${formatNotificationTime(n.createdAt)}</div>
                </div>
            `).join('');
        }
    } catch (err) {
        console.error('Error loading notifications:', err);
    }
}

function toggleNotifications() {
    const dropdown = document.getElementById('notificationDropdown');
    if (!dropdown) return;
    
    if (dropdown.style.display === 'none' || dropdown.style.display === '') {
        dropdown.style.display = 'block';
        loadNotifications();
    } else {
        dropdown.style.display = 'none';
    }
}

async function markAsRead(id) {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    try {
        await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        loadNotifications();
        
        const badge = document.getElementById('notificationBadge');
        if (badge && badge.innerText) {
            const newCount = parseInt(badge.innerText) - 1;
            if (newCount <= 0) {
                badge.style.display = 'none';
            } else {
                badge.innerText = newCount;
            }
        }
    } catch (err) {
        console.error('Error marking as read:', err);
    }
}

async function markAllRead() {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    try {
        await fetch(`${API_BASE_URL}/notifications/read-all`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        loadNotifications();
        
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.style.display = 'none';
        }
    } catch (err) {
        console.error('Error marking all as read:', err);
    }
}

// ============================================================
// 🗑️ REMOVE CARBON ADMIN LINK
// ============================================================
function removeCarbonAdminLink() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    const carbonAdminLinks = navLinks.querySelectorAll('a[href="admin-carbon.html"]');
    carbonAdminLinks.forEach(link => link.remove());
    console.log('✅ Carbon Admin link removed');
}

// ============================================================
// 🔥 ADD LIVE TRACKING LINK WITH BLUE ICON
// ============================================================
function addTrackingLinksToNav() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) {
        console.log('⚠️ Nav links container not found');
        return;
    }
    
    if (document.getElementById('liveTrackingNavLink')) {
        console.log('✅ Live Tracking link already exists');
        return;
    }
    
    const authLink = document.getElementById('authNavLink');
    
    const liveTrackingLink = document.createElement('a');
    liveTrackingLink.id = 'liveTrackingNavLink';
    liveTrackingLink.className = 'nav-link';
    liveTrackingLink.href = 'tracking-live.html';
    liveTrackingLink.innerHTML = '<i class="fas fa-satellite-dish" style="color: #2196F3;"></i> <span data-i18n="live_tracking">Live Tracking</span>';
    liveTrackingLink.style.display = 'none';
    
    const adminLiveLink = document.createElement('a');
    adminLiveLink.id = 'realtimeNavLink';
    adminLiveLink.className = 'nav-link';
    adminLiveLink.href = 'realtime-dashboard.html';
    adminLiveLink.innerHTML = '<i class="fas fa-map-marked-alt"></i> <span data-i18n="live_dashboard">Live Dashboard</span>';
    adminLiveLink.style.display = 'none';
    
    const gpsTrackerLink = document.createElement('a');
    gpsTrackerLink.id = 'gpsTrackerNavLink';
    gpsTrackerLink.className = 'nav-link';
    gpsTrackerLink.href = 'gps-tracker.html';
    gpsTrackerLink.innerHTML = '<i class="fas fa-satellite-dish"></i> <span data-i18n="gps_tracker">GPS Tracker</span>';
    gpsTrackerLink.style.display = 'none';
    
    const gpsMapLink = document.createElement('a');
    gpsMapLink.id = 'gpsMapNavLink';
    gpsMapLink.className = 'nav-link';
    gpsMapLink.href = 'gps-map.html';
    gpsMapLink.innerHTML = '<i class="fas fa-map"></i> <span data-i18n="gps_map">GPS Map</span>';
    gpsMapLink.style.display = 'none';
    
    if (authLink) {
        navLinks.insertBefore(liveTrackingLink, authLink);
        navLinks.insertBefore(adminLiveLink, authLink);
        navLinks.insertBefore(gpsTrackerLink, authLink);
        navLinks.insertBefore(gpsMapLink, authLink);
        console.log('✅ GPS & Live Track links added');
    } else {
        navLinks.appendChild(liveTrackingLink);
        navLinks.appendChild(adminLiveLink);
        navLinks.appendChild(gpsTrackerLink);
        navLinks.appendChild(gpsMapLink);
        console.log('✅ GPS & Live Track links appended');
    }
}

// ============================================================
// 🌿 ADD CARBON LINKS (WITHOUT Carbon Admin)
// ============================================================
function addCarbonLinksToNav() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) {
        console.log('⚠️ Nav links container not found');
        return;
    }
    
    if (document.getElementById('carbonDashboardNavLink')) {
        console.log('✅ Carbon links already exist');
        return;
    }
    
    const authLink = document.getElementById('authNavLink');
    
    const carbonLink = document.createElement('a');
    carbonLink.id = 'carbonDashboardNavLink';
    carbonLink.className = 'nav-link carbon-link';
    carbonLink.href = 'carbon-dashboard.html';
    carbonLink.innerHTML = `
        <i class="fas fa-leaf"></i> <span data-i18n="carbon">Carbon</span>
        <span class="eco-badge" style="background: linear-gradient(135deg, #2ecc71, #27ae60); color: #fff; font-size: 8px; padding: 2px 8px; border-radius: 12px; margin-left: 4px; font-weight: 700; text-transform: uppercase; animation: pulse-eco 2s infinite;">🌱</span>
    `;
    carbonLink.style.display = 'none';
    
    const offsetLink = document.createElement('a');
    offsetLink.id = 'carbonOffsetNavLink';
    offsetLink.className = 'nav-link';
    offsetLink.href = 'carbon-offset.html';
    offsetLink.innerHTML = '<i class="fas fa-tree" style="color: #2ecc71;"></i> <span data-i18n="offset">Offset</span>';
    offsetLink.style.display = 'none';
    
    if (authLink) {
        navLinks.insertBefore(carbonLink, authLink);
        navLinks.insertBefore(offsetLink, authLink);
        console.log('✅ Carbon links added (Carbon Admin removed)');
    } else {
        navLinks.appendChild(carbonLink);
        navLinks.appendChild(offsetLink);
        console.log('✅ Carbon links appended (Carbon Admin removed)');
    }
    
    if (!document.getElementById('carbonLinkStyles')) {
        const style = document.createElement('style');
        style.id = 'carbonLinkStyles';
        style.textContent = `
            .carbon-link {
                background: linear-gradient(135deg, rgba(46, 204, 113, 0.15), rgba(39, 174, 96, 0.05));
                border: 1px solid rgba(46, 204, 113, 0.2);
                border-radius: 10px;
                padding: 8px 18px !important;
            }
            .carbon-link:hover {
                background: linear-gradient(135deg, rgba(46, 204, 113, 0.25), rgba(39, 174, 96, 0.1));
                border-color: rgba(46, 204, 113, 0.4);
                box-shadow: 0 0 30px rgba(46, 204, 113, 0.08);
            }
            .carbon-link i {
                color: #2ecc71;
            }
            @keyframes pulse-eco {
                0%, 100% { opacity: 1; transform: scale(1); }
                50% { opacity: 0.6; transform: scale(0.95); }
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================================
// 🆕 ADD FORECAST LINKS
// ============================================================
function addForecastLinksIfNeeded() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    const authLink = document.getElementById('authNavLink');
    
    const links = [
        { id: 'forecastNavLink', href: 'forecast.html', html: '<i class="fas fa-chart-line"></i> <span data-i18n="revenue_forecast">Revenue Forecast</span>' },
        { id: 'warehouseForecastNavLink', href: 'warehouse-forecast.html', html: '<i class="fas fa-warehouse"></i> <span data-i18n="capacity_forecast">Capacity Forecast</span>' },
        { id: 'anomalyNavLink', href: 'anomaly-dashboard.html', html: '<i class="fas fa-shield-alt"></i> <span data-i18n="security">Security</span>' },
        { id: 'sentimentNavLink', href: 'sentiment-dashboard.html', html: '<i class="fas fa-smile"></i> <span data-i18n="sentiment">Sentiment</span>' }
    ];
    
    links.forEach(linkData => {
        if (!document.getElementById(linkData.id)) {
            const link = document.createElement('a');
            link.id = linkData.id;
            link.className = 'nav-link';
            link.href = linkData.href;
            link.innerHTML = linkData.html;
            link.style.display = 'none';
            
            if (authLink) {
                navLinks.insertBefore(link, authLink);
            } else {
                navLinks.appendChild(link);
            }
        }
    });
}

// ============================================================
// 🔐 ADD WEBHOOK LINK (ADMIN ONLY)
// ============================================================
function addWebhookLinkToNav() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token || user.role !== 'admin') {
        return;
    }
    
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    if (navLinks.querySelector('a[href="admin-webhooks.html"]')) {
        return;
    }
    
    const webhookLink = document.createElement('a');
    webhookLink.href = 'admin-webhooks.html';
    webhookLink.className = 'nav-link';
    webhookLink.innerHTML = '<i class="fas fa-webhook"></i> <span data-i18n="webhooks">Webhooks</span>';
    
    const adminLink = navLinks.querySelector('a[href="admin.html"]');
    const authLink = document.getElementById('authNavLink');
    
    if (adminLink && adminLink.nextSibling) {
        navLinks.insertBefore(webhookLink, adminLink.nextSibling);
    } else if (authLink) {
        navLinks.insertBefore(webhookLink, authLink);
    } else {
        navLinks.appendChild(webhookLink);
    }
}

// ============================================================
// 📦 ADD BULK UPLOAD LINK
// ============================================================
function addBulkUploadLink() {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    if (navLinks.querySelector('a[href="bulk-upload.html"]')) {
        return;
    }
    
    const bulkLink = document.createElement('a');
    bulkLink.href = 'bulk-upload.html';
    bulkLink.className = 'nav-link';
    bulkLink.innerHTML = '<i class="fas fa-file-csv" style="color: #4caf50;"></i> <span data-i18n="bulk_upload">Bulk Upload</span>';
    bulkLink.style.display = 'none';
    
    const authLink = document.getElementById('authNavLink');
    if (authLink) {
        navLinks.insertBefore(bulkLink, authLink);
    } else {
        navLinks.appendChild(bulkLink);
    }
    console.log('✅ Bulk Upload link added');
}

// ============================================================
// 🔄 ADD RECURRING SHIPMENTS LINK
// ============================================================
function addRecurringShipmentsLink() {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    if (navLinks.querySelector('a[href="recurring-shipments.html"]')) {
        return;
    }
    
    const recurringLink = document.createElement('a');
    recurringLink.href = 'recurring-shipments.html';
    recurringLink.className = 'nav-link';
    recurringLink.innerHTML = '<i class="fas fa-sync-alt" style="color: #ff9800;"></i> <span data-i18n="recurring_shipments">Recurring</span>';
    recurringLink.style.display = 'none';
    
    const authLink = document.getElementById('authNavLink');
    if (authLink) {
        navLinks.insertBefore(recurringLink, authLink);
    } else {
        navLinks.appendChild(recurringLink);
    }
    console.log('✅ Recurring Shipments link added');
}

// ============================================================
// 📦 ADD RETURNS LINK
// ============================================================
function addReturnsLink() {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    if (navLinks.querySelector('a[href="returns.html"]')) {
        return;
    }
    
    const returnsLink = document.createElement('a');
    returnsLink.href = 'returns.html';
    returnsLink.className = 'nav-link';
    returnsLink.innerHTML = '<i class="fas fa-undo-alt" style="color: #f44336;"></i> <span data-i18n="returns">Returns</span>';
    returnsLink.style.display = 'none';
    
    const authLink = document.getElementById('authNavLink');
    if (authLink) {
        navLinks.insertBefore(returnsLink, authLink);
    } else {
        navLinks.appendChild(returnsLink);
    }
    console.log('✅ Returns link added');
}

// ============================================================
// 🛡️ ADD INSURANCE LINK
// ============================================================
function addInsuranceLink() {
    const token = localStorage.getItem('token');
    if (!token) return;
    
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    if (navLinks.querySelector('a[href="insurance.html"]')) {
        return;
    }
    
    const insuranceLink = document.createElement('a');
    insuranceLink.href = 'insurance.html';
    insuranceLink.className = 'nav-link';
    insuranceLink.innerHTML = '<i class="fas fa-shield-alt" style="color: #2196F3;"></i> <span data-i18n="insurance">Insurance</span>';
    insuranceLink.style.display = 'none';
    
    const authLink = document.getElementById('authNavLink');
    if (authLink) {
        navLinks.insertBefore(insuranceLink, authLink);
    } else {
        navLinks.appendChild(insuranceLink);
    }
    console.log('✅ Insurance link added');
}

// ============================================================
// 📊 UPDATE B2B LINKS VISIBILITY
// ============================================================
function updateB2BLinks() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const isAdmin = token && user.role === 'admin';
    const isClient = token && user.role === 'client';
    
    // Bulk Upload - Admin & Client
    const bulkLink = document.querySelector('a[href="bulk-upload.html"]');
    if (bulkLink) {
        bulkLink.style.display = (isAdmin || isClient) ? 'inline-block' : 'none';
        console.log('📦 Bulk Upload:', (isAdmin || isClient) ? 'VISIBLE' : 'HIDDEN');
    }
    
    // Recurring Shipments - Admin & Client
    const recurringLink = document.querySelector('a[href="recurring-shipments.html"]');
    if (recurringLink) {
        recurringLink.style.display = (isAdmin || isClient) ? 'inline-block' : 'none';
        console.log('🔄 Recurring:', (isAdmin || isClient) ? 'VISIBLE' : 'HIDDEN');
    }
    
    // Returns - All Users
    const returnsLink = document.querySelector('a[href="returns.html"]');
    if (returnsLink) {
        returnsLink.style.display = token ? 'inline-block' : 'none';
        console.log('📦 Returns:', token ? 'VISIBLE' : 'HIDDEN');
    }
    
    // Insurance - Admin & Client
    const insuranceLink = document.querySelector('a[href="insurance.html"]');
    if (insuranceLink) {
        insuranceLink.style.display = (isAdmin || isClient) ? 'inline-block' : 'none';
        console.log('🛡️ Insurance:', (isAdmin || isClient) ? 'VISIBLE' : 'HIDDEN');
    }
}

// ============================================================
// 🔥 NAVIGATION - SHOW/HIDE LINKS BASED ON ROLE
// ============================================================
function updateAuthNavigation() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const authLink = document.getElementById('authNavLink');
    const profileLink = document.getElementById('profileNavLink');
    const adminLink = document.getElementById('adminNavLink');
    const userNameSpan = document.getElementById('userNameDisplay');
    
    const anomalyLink = document.getElementById('anomalyNavLink');
    const sentimentLink = document.getElementById('sentimentNavLink');
    const revenueForecastLink = document.getElementById('forecastNavLink');
    const capacityForecastLink = document.getElementById('warehouseForecastNavLink');
    const realtimeLink = document.getElementById('realtimeNavLink');
    const liveTrackingLink = document.getElementById('liveTrackingNavLink');
    const fleetLink = document.getElementById('fleetNavLink');
    const ticketsLink = document.getElementById('ticketsNavLink');
    const gpsTrackerLink = document.getElementById('gpsTrackerNavLink');
    const gpsMapLink = document.getElementById('gpsMapNavLink');
    const carbonLink = document.getElementById('carbonDashboardNavLink');
    const offsetLink = document.getElementById('carbonOffsetNavLink');
    
    const warehouseMgmtLink = document.getElementById('warehouseMgmtLink');
    const warehouseInventoryLink = document.getElementById('warehouseInventoryLink');
    const warehouseServiceLink = document.getElementById('warehouseServiceLink');
    const driverWarehouseLink = document.getElementById('driverWarehouseLink');

    const isAdmin = token && user.role === 'admin';
    const isClient = token && user.role === 'client';
    const isDriver = token && user.role === 'driver';
    
    console.log('🔄 Updating navigation...');
    
    if (token && user.name) {
        if (authLink) {
            authLink.innerHTML = '<i class="fas fa-sign-out-alt"></i> <span data-i18n="logout">Logout</span>';
            authLink.href = '#';
            authLink.onclick = function(e) {
                e.preventDefault();
                logoutUser();
                return false;
            };
            authLink.style.display = 'inline-block';
        }
        
        if (profileLink) {
            profileLink.style.display = 'inline-block';
        }
        
        if (carbonLink) {
            if (isAdmin) {
                carbonLink.style.display = 'inline-block';
                carbonLink.innerHTML = `
                    <i class="fas fa-leaf"></i> <span data-i18n="carbon">Carbon</span>
                    <span class="eco-badge" style="background: linear-gradient(135deg, #2ecc71, #27ae60); color: #fff; font-size: 8px; padding: 2px 8px; border-radius: 12px; margin-left: 4px; font-weight: 700; text-transform: uppercase; animation: pulse-eco 2s infinite;">🌱</span>
                `;
                carbonLink.href = 'carbon-dashboard.html';
                console.log('✅ Carbon Dashboard VISIBLE (Admin only)');
            } else {
                carbonLink.style.display = 'none';
                console.log('❌ Carbon Dashboard HIDDEN (not admin)');
            }
        }
        
        if (offsetLink) {
            if (token && user.name) {
                offsetLink.style.display = 'inline-block';
                offsetLink.innerHTML = '<i class="fas fa-tree" style="color: #2ecc71;"></i> <span data-i18n="offset">Offset</span>';
                offsetLink.href = 'carbon-offset.html';
                console.log('✅ Carbon Offset VISIBLE (All users)');
            } else {
                offsetLink.style.display = 'none';
                console.log('❌ Carbon Offset HIDDEN (not logged in)');
            }
        }
        
        if (liveTrackingLink) {
            if (token && user.name) {
                liveTrackingLink.style.display = 'inline-block';
                liveTrackingLink.innerHTML = '<i class="fas fa-satellite-dish" style="color: #2196F3;"></i> <span data-i18n="live_tracking">Live Tracking</span>';
                liveTrackingLink.href = 'tracking-live.html';
                console.log('✅ Live Tracking VISIBLE (all users) - Blue Icon');
            } else {
                liveTrackingLink.style.display = 'none';
                console.log('❌ Live Tracking HIDDEN (not logged in)');
            }
        }
        
        if (realtimeLink) {
            if (isAdmin) {
                realtimeLink.style.display = 'inline-block';
                realtimeLink.innerHTML = '<i class="fas fa-map-marked-alt"></i> <span data-i18n="live_dashboard">Live Dashboard</span>';
                realtimeLink.href = 'realtime-dashboard.html';
                console.log('✅ Admin Live Dashboard VISIBLE (admin only)');
            } else {
                realtimeLink.style.display = 'none';
                console.log('❌ Admin Live Dashboard HIDDEN (not admin)');
            }
        }
        
        if (gpsTrackerLink) {
            if (token && user.name) {
                gpsTrackerLink.style.display = 'inline-block';
                gpsTrackerLink.innerHTML = '<i class="fas fa-satellite-dish"></i> <span data-i18n="gps_tracker">GPS Tracker</span>';
                gpsTrackerLink.href = 'gps-tracker.html';
                console.log('✅ GPS Tracker VISIBLE (all users)');
            } else {
                gpsTrackerLink.style.display = 'none';
                console.log('❌ GPS Tracker HIDDEN (not logged in)');
            }
        }
        
        if (gpsMapLink) {
            if (token && user.name) {
                gpsMapLink.style.display = 'inline-block';
                gpsMapLink.innerHTML = '<i class="fas fa-map"></i> <span data-i18n="gps_map">GPS Map</span>';
                gpsMapLink.href = 'gps-map.html';
                console.log('✅ GPS Map VISIBLE (all users)');
            } else {
                gpsMapLink.style.display = 'none';
                console.log('❌ GPS Map HIDDEN (not logged in)');
            }
        }
        
        if (anomalyLink) {
            anomalyLink.style.display = isAdmin ? 'inline-block' : 'none';
            if (isAdmin) {
                anomalyLink.innerHTML = '<i class="fas fa-shield-alt"></i> <span data-i18n="security">Security</span>';
                anomalyLink.href = 'anomaly-dashboard.html';
                console.log('✅ Security link VISIBLE');
            }
        }
        
        if (sentimentLink) {
            sentimentLink.style.display = isAdmin ? 'inline-block' : 'none';
            if (isAdmin) {
                sentimentLink.innerHTML = '<i class="fas fa-smile"></i> <span data-i18n="sentiment">Sentiment</span>';
                sentimentLink.href = 'sentiment-dashboard.html';
                console.log('✅ Sentiment link VISIBLE (admin)');
            }
        }
        
        if (revenueForecastLink) {
            revenueForecastLink.style.display = isAdmin ? 'inline-block' : 'none';
            if (isAdmin) {
                revenueForecastLink.innerHTML = '<i class="fas fa-chart-line"></i> <span data-i18n="revenue_forecast">Revenue Forecast</span>';
                revenueForecastLink.href = 'forecast.html';
                console.log('✅ Revenue Forecast link VISIBLE (admin)');
            }
        }
        
        if (capacityForecastLink) {
            capacityForecastLink.style.display = isAdmin ? 'inline-block' : 'none';
            if (isAdmin) {
                capacityForecastLink.innerHTML = '<i class="fas fa-warehouse"></i> <span data-i18n="capacity_forecast">Capacity Forecast</span>';
                capacityForecastLink.href = 'warehouse-forecast.html';
                console.log('✅ Capacity Forecast link VISIBLE (admin)');
            }
        }
        
        if (adminLink) {
            adminLink.style.display = isAdmin ? 'inline-block' : 'none';
        }
        
        if (fleetLink) {
            if (isAdmin) {
                fleetLink.style.display = 'inline-block';
            } else {
                fleetLink.style.display = 'none';
            }
        }
        
        if (ticketsLink) {
            if (isAdmin) {
                ticketsLink.href = 'admin-tickets.html';
                ticketsLink.innerHTML = '<i class="fas fa-ticket-alt"></i> <span data-i18n="tickets">Tickets</span>';
                ticketsLink.style.display = 'inline-block';
            } else if (isClient) {
                ticketsLink.href = 'support-tickets.html';
                ticketsLink.innerHTML = '<i class="fas fa-ticket-alt"></i> <span data-i18n="support">Support</span>';
                ticketsLink.style.display = 'inline-block';
            } else {
                ticketsLink.style.display = 'none';
            }
        }
        
        if (warehouseMgmtLink) {
            warehouseMgmtLink.style.display = isAdmin ? 'inline-block' : 'none';
        }
        if (warehouseInventoryLink) {
            warehouseInventoryLink.style.display = isAdmin ? 'inline-block' : 'none';
        }
        if (warehouseServiceLink) {
            warehouseServiceLink.style.display = isClient ? 'inline-block' : 'none';
        }
        if (driverWarehouseLink) {
            driverWarehouseLink.style.display = isDriver ? 'inline-block' : 'none';
        }
        
        if (userNameSpan) {
            userNameSpan.style.display = 'inline-flex';
            userNameSpan.style.alignItems = 'center';
            userNameSpan.style.gap = '8px';
            userNameSpan.style.background = 'rgba(212, 175, 55, 0.15)';
            userNameSpan.style.padding = '5px 12px 5px 8px';
            userNameSpan.style.borderRadius = '40px';
            userNameSpan.innerHTML = `<i class="fas fa-user-circle" style="font-size: 1.2rem;"></i> ${user.name}`;
        }
        
    } else {
        if (authLink) {
            authLink.innerHTML = '<i class="fas fa-sign-in-alt"></i> <span data-i18n="login">Login</span>';
            authLink.href = 'login.html';
            authLink.onclick = null;
            authLink.style.display = 'inline-block';
        }
        
        if (profileLink) profileLink.style.display = 'none';
        if (adminLink) adminLink.style.display = 'none';
        
        if (carbonLink) carbonLink.style.display = 'none';
        if (offsetLink) offsetLink.style.display = 'none';
        if (liveTrackingLink) liveTrackingLink.style.display = 'none';
        if (realtimeLink) realtimeLink.style.display = 'none';
        if (gpsTrackerLink) gpsTrackerLink.style.display = 'none';
        if (gpsMapLink) gpsMapLink.style.display = 'none';
        if (anomalyLink) anomalyLink.style.display = 'none';
        if (sentimentLink) sentimentLink.style.display = 'none';
        if (revenueForecastLink) revenueForecastLink.style.display = 'none';
        if (capacityForecastLink) capacityForecastLink.style.display = 'none';
        if (fleetLink) fleetLink.style.display = 'none';
        if (ticketsLink) ticketsLink.style.display = 'none';
        if (warehouseMgmtLink) warehouseMgmtLink.style.display = 'none';
        if (warehouseInventoryLink) warehouseInventoryLink.style.display = 'none';
        if (warehouseServiceLink) warehouseServiceLink.style.display = 'none';
        if (driverWarehouseLink) driverWarehouseLink.style.display = 'none';
        
        if (userNameSpan) {
            userNameSpan.style.display = 'none';
        }
    }
    
    // ✅ UPDATE B2B LINKS VISIBILITY
    updateB2BLinks();
    
    updateAdminNavigation();
}

// ============================================================
// 🆕 UPDATE ADMIN NAVIGATION
// ============================================================
function updateAdminNavigation() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const isAdmin = token && user.role === 'admin';
    
    const webhookLink = document.querySelector('a[href="admin-webhooks.html"]');
    if (webhookLink) {
        webhookLink.style.display = isAdmin ? 'inline-block' : 'none';
    }
    
    const apiKeyLink = document.querySelector('a[href="admin-api-keys.html"]');
    if (apiKeyLink) {
        apiKeyLink.style.display = isAdmin ? 'inline-block' : 'none';
    }
    
    const apiDocsLink = document.querySelector('a[href="api-docs.html"]');
    if (apiDocsLink) {
        apiDocsLink.style.display = isAdmin ? 'inline-block' : 'none';
    }
}

// ============================================================
// 🔔 NOTIFICATION BELL
// ============================================================
function addNotificationBellIfNeeded() {
    if (window.location.pathname.includes('admin.html')) return;
    
    if (document.querySelector('.notification-bell')) {
        console.log('✅ Notification bell already exists');
        return;
    }
    
    const navLinks = document.querySelector('.nav-links');
    const authLink = document.getElementById('authNavLink');
    
    if (navLinks) {
        const bellHtml = `
            <div class="notification-bell" onclick="toggleNotifications()">
                <i class="fas fa-bell"></i>
                <span id="notificationBadge" class="notification-badge" style="display: none;">0</span>
            </div>
        `;
        
        if (authLink) {
            authLink.insertAdjacentHTML('beforebegin', bellHtml);
        } else {
            navLinks.insertAdjacentHTML('beforeend', bellHtml);
        }
        console.log('✅ Notification bell added');
    }
    
    if (!document.getElementById('notificationDropdown')) {
        const dropdownHtml = `
            <div id="notificationDropdown" class="notification-dropdown" style="display: none;">
                <div class="notification-header">
                    <h4 data-i18n="notifications">Notifications</h4>
                    <button onclick="markAllRead()" class="mark-read-btn" data-i18n="mark_all_read">Mark all read</button>
                </div>
                <div id="notificationList" class="notification-list">
                    <p style="text-align:center; padding:20px;" data-i18n="loading">Loading...</p>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', dropdownHtml);
        console.log('✅ Notification dropdown added');
    }
}

// ============================================================
// CLOSE NOTIFICATION DROPDOWN
// ============================================================
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('notificationDropdown');
    const bell = document.querySelector('.notification-bell');
    if (dropdown && bell && !bell.contains(event.target) && !dropdown.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});

// ============================================================
// LOGOUT FUNCTION
// ============================================================
function logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('apiKey');
    
    const webhookLink = document.querySelector('a[href="admin-webhooks.html"]');
    if (webhookLink) webhookLink.remove();
    
    showToast('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// ============================================================
// CAREER APPLICATION HANDLERS
// ============================================================
window.applyForJob = function(position) {
    const name = prompt("Enter your full name:");
    if (!name) return;
    const email = prompt("Enter your email address:");
    if (!email) return;
    submitApplication(name, email, position);
};

window.openApplication = function() {
    const name = prompt("Enter your full name:");
    if (!name) return;
    const email = prompt("Enter your email address:");
    if (!email) return;
    const position = prompt("What position are you interested in?");
    if (!position) return;
    submitApplication(name, email, position);
};

async function submitApplication(name, email, position) {
    try {
        const response = await fetch(`${API_BASE_URL}/careers`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, position })
        });
        const data = await response.json();
        if (data.success) {
            showToast(`✅ Application submitted for ${position}!`, 'success');
        } else {
            showToast('❌ Error: ' + data.message, 'error');
        }
    } catch (error) {
        showToast('❌ Connection error', 'error');
    }
}

// ============================================================
// SHIPMENT TRACKING
// ============================================================
window.trackShipment = async function() {
    const trackingNumber = document.getElementById('trackingNumber')?.value.trim();
    if (!trackingNumber) {
        showToast('Please enter a tracking number', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/tracking/${trackingNumber}`);
        const shipment = await response.json();
        if (shipment.message === 'Shipment not found') {
            showToast('Shipment not found', 'error');
            return;
        }
        displayShipment(shipment);
    } catch (error) {
        showToast('Error tracking shipment', 'error');
    }
};

function displayShipment(shipment) {
    const statusMap = {
        'pending': '📋 Pending',
        'picked_up': '📦 Picked Up',
        'in_transit': '🚚 In Transit',
        'out_for_delivery': '🏠 Out for Delivery',
        'delivered': '✅ Delivered'
    };
    
    const resultDiv = document.getElementById('trackingResult');
    if (resultDiv) {
        resultDiv.innerHTML = `
            <div class="result-card glass-card">
                <h3 style="color:#D4AF37;" data-i18n="shipment_details">Shipment Details</h3>
                <p><strong data-i18n="tracking">Tracking:</strong> ${shipment.trackingNumber}</p>
                <p><strong data-i18n="status">Status:</strong> ${statusMap[shipment.status]}</p>
                <p><strong data-i18n="sender">From:</strong> ${shipment.senderName} (${shipment.senderAddress})</p>
                <p><strong data-i18n="receiver">To:</strong> ${shipment.receiverName} (${shipment.receiverAddress})</p>
                <p><strong data-i18n="weight">Weight:</strong> ${shipment.weight} kg</p>
            </div>
        `;
        resultDiv.style.display = 'block';
    }
}

// ============================================================
// 🌿 CARBON FUNCTIONS
// ============================================================
window.openCarbonDashboard = function() {
    window.location.href = 'carbon-dashboard.html';
};

window.openCarbonOffset = function() {
    window.location.href = 'carbon-offset.html';
};

// ============================================================
// 📱 MOBILE NAVIGATION TOGGLE
// ============================================================
function toggleMobileNav() {
    const navLinks = document.getElementById('navLinks');
    const navToggle = document.querySelector('.nav-toggle');
    
    if (navLinks) {
        navLinks.classList.toggle('open');
    }
    if (navToggle) {
        navToggle.classList.toggle('active');
    }
}

document.addEventListener('click', function(event) {
    const nav = document.querySelector('.clean-nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.getElementById('navLinks');
    
    if (nav && navLinks && navToggle) {
        if (!nav.contains(event.target) && navLinks.classList.contains('open')) {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
        }
    }
});

document.querySelectorAll('.nav-links a, .nav-links .nav-link, .nav-links .notification-bell').forEach(link => {
    link.addEventListener('click', function() {
        const navLinks = document.getElementById('navLinks');
        const navToggle = document.querySelector('.nav-toggle');
        if (window.innerWidth <= 768) {
            navLinks?.classList.remove('open');
            navToggle?.classList.remove('active');
        }
    });
});

window.addEventListener('resize', function() {
    const navLinks = document.getElementById('navLinks');
    const navToggle = document.querySelector('.nav-toggle');
    if (window.innerWidth > 768 && navLinks) {
        navLinks.classList.remove('open');
        if (navToggle) {
            navToggle.classList.remove('active');
        }
    }
});

// ============================================================
// 🌐 LANGUAGE SWITCHER - AUTO ADD TO ALL PAGES
// ============================================================

function addLanguageSwitcher() {
    if (document.querySelector('.language-switcher')) {
        console.log('✅ Language switcher already exists');
        return;
    }

    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) {
        console.log('⚠️ Nav links not found, retrying...');
        setTimeout(addLanguageSwitcher, 1000);
        return;
    }

    const switcher = document.createElement('div');
    switcher.className = 'language-switcher';
    switcher.style.cssText = `
        display: inline-flex;
        gap: 6px;
        align-items: center;
        margin-left: 15px;
        padding: 4px 8px;
        background: rgba(255,255,255,0.05);
        border-radius: 30px;
        border: 1px solid rgba(212,175,55,0.15);
    `;

    const currentLang = document.cookie.split('; ').find(row => row.startsWith('lang='))?.split('=')[1] || 'en';

    const enBtn = document.createElement('button');
    enBtn.id = 'langEn';
    enBtn.className = `lang-btn ${currentLang === 'en' ? 'active' : ''}`;
    enBtn.setAttribute('data-i18n', 'english');
    enBtn.textContent = '🇬🇧 EN';
    enBtn.onclick = () => switchLanguage('en');
    enBtn.style.cssText = `
        background: ${currentLang === 'en' ? 'linear-gradient(135deg, #D4AF37, #FFD700)' : 'transparent'};
        color: ${currentLang === 'en' ? '#050505' : '#888'};
        border: none;
        padding: 4px 10px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 0.7rem;
        font-weight: 600;
        transition: all 0.3s ease;
        font-family: 'Inter', sans-serif;
    `;

    const arBtn = document.createElement('button');
    arBtn.id = 'langAr';
    arBtn.className = `lang-btn ${currentLang === 'ar' ? 'active' : ''}`;
    arBtn.setAttribute('data-i18n', 'arabic');
    arBtn.textContent = '🇸🇦 عربي';
    arBtn.onclick = () => switchLanguage('ar');
    arBtn.style.cssText = `
        background: ${currentLang === 'ar' ? 'linear-gradient(135deg, #D4AF37, #FFD700)' : 'transparent'};
        color: ${currentLang === 'ar' ? '#050505' : '#888'};
        border: none;
        padding: 4px 10px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 0.7rem;
        font-weight: 600;
        transition: all 0.3s ease;
        font-family: 'Inter', sans-serif;
    `;

    [enBtn, arBtn].forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.background = 'rgba(212,175,55,0.1)';
                this.style.color = '#D4AF37';
            }
        });
        btn.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.background = 'transparent';
                this.style.color = '#888';
            }
        });
    });

    switcher.appendChild(enBtn);
    switcher.appendChild(arBtn);

    const authLink = document.getElementById('authNavLink');
    if (authLink) {
        navLinks.insertBefore(switcher, authLink);
    } else {
        navLinks.appendChild(switcher);
    }

    console.log('✅ Language switcher added to navigation');
}

// ============================================================
// 🔄 SWITCH LANGUAGE
// ============================================================

async function switchLanguage(lang) {
    console.log('🌐 Switching language to:', lang);
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        const btnId = btn.id || '';
        if (btnId === `lang${lang.charAt(0).toUpperCase() + lang.slice(1)}`) {
            btn.classList.add('active');
        }
    });
    
    try {
        const res = await fetch(`${API_BASE_URL}/language`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ language: lang })
        });
        
        const data = await res.json();
        console.log('📥 Language switch response:', data);
        
        if (data.success) {
            document.cookie = `lang=${lang}; path=/; max-age=31536000`;
            await loadTranslations();
            
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.classList.remove('active');
                const btnId = btn.id || '';
                if (btnId === `lang${lang.charAt(0).toUpperCase() + lang.slice(1)}`) {
                    btn.classList.add('active');
                }
            });
            
            showToast(`Language switched to ${lang === 'ar' ? 'العربية' : 'English'}`, 'success');
            
            if (lang === 'ar') {
                document.documentElement.dir = 'rtl';
                document.documentElement.lang = 'ar';
                document.body.style.direction = 'rtl';
            } else {
                document.documentElement.dir = 'ltr';
                document.documentElement.lang = 'en';
                document.body.style.direction = 'ltr';
            }
            
            console.log('✅ Language switched successfully!');
        } else {
            console.error('❌ Language switch failed:', data.message);
        }
    } catch (err) {
        console.error('❌ Language switch error:', err.message);
    }
}

// ============================================================
// 🌐 LOAD TRANSLATIONS AND UPDATE UI
// ============================================================

async function loadTranslations() {
    try {
        const lang = document.cookie.split('; ').find(row => row.startsWith('lang='))?.split('=')[1] || 'en';
        console.log('🌐 Loading translations for:', lang);
        
        const res = await fetch(`${API_BASE_URL}/translations?lang=${lang}`);
        const data = await res.json();
        
        if (data.success) {
            window.translations = data.translations;
            window.currentLanguage = data.language;
            
            console.log('📖 Translations loaded:', Object.keys(window.translations).length, 'keys');
            
            const elements = document.querySelectorAll('[data-i18n]');
            console.log('📝 Found', elements.length, 'elements with data-i18n');
            
            let updatedCount = 0;
            elements.forEach(el => {
                const key = el.dataset.i18n;
                if (window.translations[key]) {
                    el.textContent = window.translations[key];
                    updatedCount++;
                }
            });
            console.log(`✅ Updated ${updatedCount} elements with translations`);
            
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.dataset.i18nPlaceholder;
                if (window.translations[key]) {
                    el.placeholder = window.translations[key];
                }
            });
            
            document.querySelectorAll('[data-i18n-value]').forEach(el => {
                const key = el.dataset.i18nValue;
                if (window.translations[key]) {
                    el.value = window.translations[key];
                }
            });
            
            if (window.translations.page_title) {
                document.title = window.translations.page_title;
            }
            
            if (lang === 'ar') {
                document.documentElement.dir = 'rtl';
                document.documentElement.lang = 'ar';
                document.body.style.direction = 'rtl';
            } else {
                document.documentElement.dir = 'ltr';
                document.documentElement.lang = 'en';
                document.body.style.direction = 'ltr';
            }
            
            document.dispatchEvent(new Event('translationsLoaded'));
            
            console.log('✅ Translations loaded and applied for:', lang);
        } else {
            console.error('❌ Failed to load translations:', data);
        }
    } catch (err) {
        console.error('❌ Translation load error:', err.message);
    }
}

// ============================================================
// 🚀 INIT - DOM CONTENT LOADED
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM loaded, initializing...');
    
    addLegalLinksToFooter();
    initCookieConsent();
    removeCarbonAdminLink();
    
    addCarbonLinksToNav();
    addTrackingLinksToNav();
    addForecastLinksIfNeeded();
    addWebhookLinkToNav();
    
    // ✅ ADD B2B LINKS
    addBulkUploadLink();
    addRecurringShipmentsLink();
    addReturnsLink();
    addInsuranceLink();
    
    updateAuthNavigation();
    addNotificationBellIfNeeded();
    
    setTimeout(addLanguageSwitcher, 500);
    setTimeout(autoAddTranslationAttributes, 700);
    setTimeout(loadTranslations, 800);
    
    setTimeout(() => {
        if (localStorage.getItem('token')) {
            loadNotifications();
        }
    }, 1000);
});

// ============================================================
// 🚀 INIT - WINDOW LOAD
// ============================================================

window.addEventListener('load', function() {
    console.log('📄 Window loaded, updating navigation...');
    updateAuthNavigation();
    
    const footer = document.querySelector('footer');
    if (footer && !footer.querySelector('.legal-links')) {
        console.log('🔄 Retrying legal links on window load...');
        addLegalLinksToFooter();
    }
});

// ============================================================
// AUTO-REFRESH NOTIFICATIONS
// ============================================================
setInterval(() => {
    if (localStorage.getItem('token')) {
        loadNotifications();
    }
}, 30000);

// ============================================================
// 💬 FLOATING CHAT WIDGET - FULL FUNCTIONALITY
// ============================================================

const API_BASE = API_BASE_URL;

function toggleChat() {
    const modal = document.getElementById('chatModal');
    if (!modal) return;
    
    modal.classList.toggle('open');
    
    if (modal.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
        loadModalConversations();
        setTimeout(() => {
            const firstItem = document.querySelector('#modalConversationList .conversation-item');
            if (firstItem) {
                firstItem.click();
            }
        }, 500);
    } else {
        document.body.style.overflow = '';
    }
}

async function loadModalConversations() {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const res = await fetch(`${API_BASE}/chat/conversations`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();

        const list = document.getElementById('modalConversationList');
        const countEl = document.getElementById('modalConversationCount');

        if (!list) return;

        if (!data.success || data.conversations.length === 0) {
            list.innerHTML = `
                <div class="empty-state-modal">
                    <i class="fas fa-inbox"></i>
                    <p>No conversations</p>
                    <span>Start a new chat</span>
                </div>
            `;
            if (countEl) countEl.textContent = '0';
            return;
        }

        if (countEl) countEl.textContent = data.conversations.length;

        let totalUnread = 0;
        list.innerHTML = data.conversations.map(conv => {
            const partner = conv.partner;
            const lastMsg = conv.lastMessage;
            const unread = conv.unreadCount || 0;
            totalUnread += unread;

            const initial = partner.name ? partner.name.charAt(0).toUpperCase() : '?';
            const roleBadge = partner.role === 'admin' ? '👑' :
                             partner.role === 'driver' ? '🚚' : '👤';
            const lastMsgPreview = lastMsg ? lastMsg.message.substring(0, 40) : 'No messages';
            const time = lastMsg ? new Date(lastMsg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

            return `
                <div class="conversation-item" 
                     onclick="loadModalConversation('${partner._id}', '${partner.name}', '${partner.role}')">
                    <div class="avatar">${initial}</div>
                    <div class="info">
                        <div class="name">
                            ${partner.name}
                            <span class="role-badge">${roleBadge}</span>
                        </div>
                        <div class="last-msg">${lastMsgPreview}</div>
                    </div>
                    ${unread > 0 ? `<div class="unread-dot"></div>` : ''}
                    <div class="time">${time}</div>
                </div>
            `;
        }).join('');

        const badge = document.getElementById('chatBadge');
        if (badge) {
            badge.textContent = totalUnread > 0 ? totalUnread : '0';
        }

    } catch (err) {
        console.error('Load conversations error:', err);
    }
}

let modalCurrentPartner = null;
let modalCurrentId = null;

async function loadModalConversation(userId, name, role) {
    modalCurrentId = userId;
    modalCurrentPartner = { _id: userId, name, role };

    const avatar = document.getElementById('modalAvatar');
    const partnerName = document.getElementById('modalPartnerName');
    const partnerStatus = document.getElementById('modalPartnerStatus');

    if (avatar) avatar.textContent = name.charAt(0).toUpperCase();
    if (partnerName) partnerName.textContent = name;
    if (partnerStatus) {
        partnerStatus.textContent = role === 'admin' ? '👑 Admin • Online' :
                                    role === 'driver' ? '🚚 Driver' : '👤 Client';
        partnerStatus.className = 'modal-partner-status online';
    }

    const messagesContainer = document.getElementById('modalChatMessages');
    if (!messagesContainer) return;

    messagesContainer.innerHTML = `
        <div class="empty-state-modal">
            <i class="fas fa-spinner fa-pulse"></i>
            <p>Loading messages...</p>
        </div>
    `;

    const token = localStorage.getItem('token');
    if (!token) return;

    try {
        const res = await fetch(`${API_BASE}/chat/conversation/${userId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();

        if (!data.success || data.messages.length === 0) {
            messagesContainer.innerHTML = `
                <div class="empty-state-modal">
                    <i class="fas fa-comment"></i>
                    <p>No messages yet</p>
                    <span>Send a message to start</span>
                </div>
            `;
            return;
        }

        const user = JSON.parse(localStorage.getItem('user') || '{}');
        let html = '';
        data.messages.forEach(msg => {
            const isMine = msg.sender._id === user.id;
            const time = new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            html += `
                <div class="message-wrapper-modal ${isMine ? 'sent' : 'received'}">
                    <div class="message-bubble-modal ${isMine ? 'sent' : 'received'}">
                        ${msg.message}
                        <span class="msg-time">${time}</span>
                    </div>
                </div>
            `;
        });

        messagesContainer.innerHTML = html;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        await fetch(`${API_BASE}/chat/mark-read/${userId}`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        loadModalConversations();

    } catch (err) {
        console.error('Load conversation error:', err);
        messagesContainer.innerHTML = `
            <div class="empty-state-modal">
                <i class="fas fa-exclamation-triangle" style="color:#ff6b6b;"></i>
                <p style="color:#ff6b6b;">Error loading messages</p>
                <span>Please try again</span>
            </div>
        `;
    }
}

async function sendModalMessage() {
    const input = document.getElementById('modalMessageInput');
    const message = input.value.trim();
    if (!message) {
        console.log('❌ No message to send');
        return;
    }
    
    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login first');
        return;
    }
    
    const sendBtn = document.getElementById('modalSendBtn');
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i>';
    
    try {
        const usersRes = await fetch('https://tamyokiy-backend.onrender.com/api/chat/users', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const usersData = await usersRes.json();
        
        let receiverId = null;
        let receiverName = 'Admin';
        let receiverRole = 'admin';
        
        if (usersData.users && usersData.users.length > 0) {
            const receiver = usersData.users[0];
            receiverId = receiver._id;
            receiverName = receiver.name;
            receiverRole = receiver.role;
            console.log('👤 Sending to:', receiverName);
        } else {
            console.log('⚠️ No users found via /chat/users, trying to find any user...');
            
            try {
                const allUsersRes = await fetch('https://tamyokiy-backend.onrender.com/api/admin/users', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const allUsersData = await allUsersRes.json();
                
                if (allUsersData && allUsersData.length > 0) {
                    const admin = allUsersData.find(u => u.role === 'admin') || allUsersData[0];
                    receiverId = admin._id;
                    receiverName = admin.name;
                    receiverRole = admin.role;
                    console.log('👤 Found user via admin API:', receiverName);
                }
            } catch (err) {
                console.log('⚠️ Could not find any user:', err.message);
            }
            
            if (!receiverId) {
                alert('No support staff available. Please contact system administrator.');
                sendBtn.disabled = false;
                sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
                return;
            }
        }
        
        const res = await fetch('https://tamyokiy-backend.onrender.com/api/chat/send', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                receiverId: receiverId,
                message: message,
                subject: 'Chat Message'
            })
        });
        
        const data = await res.json();
        console.log('📤 Send message response:', data);
        
        if (data.success) {
            input.value = '';
            loadModalConversation(receiverId, receiverName, receiverRole);
            loadModalConversations();
            showToast('✅ Message sent successfully!', 'success');
        } else {
            console.error('❌ Error:', data.message);
            alert('Error sending message: ' + data.message);
        }
    } catch (err) {
        console.error('❌ Send message error:', err);
        alert('Error sending message. Please try again.');
    }
    
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
}

let modalInterval = null;

function startModalRefresh() {
    if (modalInterval) clearInterval(modalInterval);
    modalInterval = setInterval(() => {
        const modal = document.getElementById('chatModal');
        if (modal && modal.classList.contains('open')) {
            if (modalCurrentId) {
                loadModalConversation(modalCurrentId, modalCurrentPartner.name, modalCurrentPartner.role);
            }
            loadModalConversations();
        }
    }, 5000);
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('chatModal');
        if (modal && modal.classList.contains('open')) {
            toggleChat();
        }
    }
    
    if (e.key === 'Enter' && !e.shiftKey) {
        const input = document.getElementById('modalMessageInput');
        if (input && document.activeElement === input) {
            e.preventDefault();
            sendModalMessage();
        }
    }
});

if (document.getElementById('chatModal')) {
    loadModalConversations();
    startModalRefresh();

    document.getElementById('chatModal').addEventListener('click', function(e) {
        if (e.target === this) {
            toggleChat();
        }
    });

    console.log('💬 Floating chat widget initialized!');
}
// ============================================================
// 🔐 ROLE-BASED ACCESS CONTROL FOR B2B PAGES
// ============================================================

function checkPageAccess() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const role = user.role || 'guest';
    
    // Define which roles can access which pages
    const pageAccess = {
        'bulk-upload.html': ['admin', 'client'],
        'recurring-shipments.html': ['admin', 'client'],
        'returns.html': ['admin', 'client', 'driver'],
        'insurance.html': ['admin', 'client']
    };
    
    // Get current page
    const currentPage = window.location.pathname.split('/').pop();
    
    // Check if current page requires access
    if (pageAccess[currentPage]) {
        const allowedRoles = pageAccess[currentPage];
        
        // If not logged in or role not allowed
        if (!token || !allowedRoles.includes(role)) {
            // Show access denied message
            document.body.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;background:#050505;color:#fff;font-family:'Inter',sans-serif;padding:20px;text-align:center;">
                    <div style="font-size:4rem;margin-bottom:20px;">🔒</div>
                    <h1 style="color:#D4AF37;font-size:2rem;margin-bottom:10px;">Access Denied</h1>
                    <p style="color:#b0b0b0;font-size:1.1rem;max-width:400px;margin-bottom:20px;">
                        You don't have permission to view this page. This feature is only available for:
                    </p>
                    <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-bottom:20px;">
                        ${allowedRoles.map(r => `<span style="background:rgba(212,175,55,0.1);color:#D4AF37;padding:6px 16px;border-radius:20px;font-size:0.85rem;border:1px solid rgba(212,175,55,0.2);">${r.charAt(0).toUpperCase() + r.slice(1)}</span>`).join('')}
                    </div>
                    <a href="index.html" style="color:#D4AF37;text-decoration:underline;font-size:1rem;">← Go back to Home</a>
                </div>
            `;
            return false;
        }
    }
    return true;
}

// ============================================================
// 🔄 UPDATE NAVIGATION LINKS BASED ON ROLE
// ============================================================

function updateB2BNavLinks() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const role = user.role || 'guest';
    
    const pageAccess = {
        'bulk-upload.html': ['admin', 'client'],
        'recurring-shipments.html': ['admin', 'client'],
        'returns.html': ['admin', 'client', 'driver'],
        'insurance.html': ['admin', 'client']
    };
    
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href && pageAccess[href]) {
            if (pageAccess[href].includes(role)) {
                link.style.display = 'inline-flex';
                link.style.alignItems = 'center';
                link.style.gap = '4px';
            } else {
                link.style.display = 'none';
            }
        }
    });
}

// ============================================================
// 🚀 RUN ON PAGE LOAD
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    // Check access first
    const hasAccess = checkPageAccess();
    if (!hasAccess) return;
    
    // Update nav links
    updateB2BNavLinks();
});
// ============================================================
// ANIMATION STYLES
// ============================================================
const styleElement = document.createElement('style');
styleElement.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .notification-bell {
        position: relative;
        cursor: pointer;
        margin-left: 15px;
        font-size: 1.2rem;
        color: #D4AF37;
        transition: all 0.3s ease;
        display: inline-flex;
        align-items: center;
    }
    .notification-bell:hover {
        transform: scale(1.05);
        color: #FFD700;
    }
    .notification-badge {
        position: absolute;
        top: -8px;
        right: -8px;
        background: #ff6b6b;
        color: white;
        font-size: 0.65rem;
        font-weight: 600;
        padding: 2px 6px;
        border-radius: 50%;
        min-width: 18px;
        text-align: center;
    }
    .notification-dropdown {
        position: fixed;
        top: 70px;
        right: 20px;
        width: 350px;
        max-height: 450px;
        background: #1a1a2e;
        border-radius: 16px;
        border: 1px solid rgba(212,175,55,0.3);
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        overflow: hidden;
        z-index: 10000;
    }
    .notification-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px;
        background: rgba(212,175,55,0.1);
        border-bottom: 1px solid rgba(212,175,55,0.2);
    }
    .notification-header h4 {
        color: #D4AF37;
        margin: 0;
        font-size: 1rem;
    }
    .mark-read-btn {
        background: transparent;
        border: 1px solid rgba(212,175,55,0.5);
        color: #D4AF37;
        padding: 4px 10px;
        border-radius: 20px;
        font-size: 0.7rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .mark-read-btn:hover {
        background: rgba(212,175,55,0.2);
    }
    .notification-list {
        max-height: 380px;
        overflow-y: auto;
    }
    .notification-list::-webkit-scrollbar {
        width: 4px;
    }
    .notification-list::-webkit-scrollbar-track {
        background: rgba(255,255,255,0.05);
    }
    .notification-list::-webkit-scrollbar-thumb {
        background: #D4AF37;
        border-radius: 10px;
    }
    .notification-item {
        padding: 12px 15px;
        border-bottom: 1px solid rgba(255,255,255,0.05);
        cursor: pointer;
        transition: background 0.3s ease;
    }
    .notification-item:hover {
        background: rgba(212,175,55,0.08);
    }
    .notification-item.unread {
        background: rgba(212,175,55,0.05);
        border-left: 3px solid #D4AF37;
    }
    .notification-title {
        font-weight: 600;
        margin-bottom: 5px;
        color: #e0e0e0;
        font-size: 0.9rem;
    }
    .notification-message {
        font-size: 0.8rem;
        color: #b0b0b0;
        line-height: 1.4;
    }
    .notification-time {
        font-size: 0.65rem;
        color: #666;
        margin-top: 5px;
    }
`;
document.head.appendChild(styleElement);

console.log('✅ script.js loaded successfully');
console.log('📊 Navigation Summary:');
console.log('   🔗 Legal Links Added to Footer');
console.log('   🍪 Cookie Consent Banner Added');
console.log('   🗑️ Carbon Admin link REMOVED');
console.log('   📍 Live Tracking -> tracking-live.html (ALL USERS - 🔵 Blue Icon)');
console.log('   📊 Live Dashboard -> realtime-dashboard.html (ADMIN ONLY)');
console.log('   🔔 Notification Bell Added');
console.log('   🗺️ GPS Tracker -> gps-tracker.html (ALL USERS)');
console.log('   🗺️ GPS Map -> gps-map.html (ALL USERS)');
console.log('   🔌 Webhooks -> admin-webhooks.html (ADMIN ONLY)');
console.log('   📦 Bulk Upload -> bulk-upload.html (ADMIN & CLIENT)');
console.log('   🔄 Recurring -> recurring-shipments.html (ADMIN & CLIENT)');
console.log('   📦 Returns -> returns.html (ALL USERS)');
console.log('   🛡️ Insurance -> insurance.html (ADMIN & CLIENT)');
console.log('   🌐 Language Switcher Added');
console.log('   📖 Translation Support Added');
console.log('   🏷️ Auto data-i18n Attribute Added');
console.log('   🔄 Language Switch - NO PAGE REFRESH');
console.log('   📝 RTL Support for Arabic');
console.log('   💬 Floating Chat Widget - Send to Anyone');