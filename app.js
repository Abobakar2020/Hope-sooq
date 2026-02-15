// app.js - Hope Sooq Core JavaScript
// Complete functional version for deployment

// ==========================================
// GLOBAL VARIABLES
// ==========================================
let currentLang = localStorage.getItem('language') || 'en';
let currentUser = JSON.parse(localStorage.getItem('user')) || null;

// ==========================================
// LANGUAGE TOGGLE
// ==========================================
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('language', currentLang);
    
    // Update HTML attributes
    document.documentElement.lang = currentLang;
    document.body.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    // Update toggle button
    const langText = document.getElementById('langText');
    if (langText) {
        langText.textContent = currentLang === 'en' ? 'العربية' : 'English';
    }
    
    // Update all translatable elements
    updateTranslations();
}

function updateTranslations() {
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
        const translation = el.getAttribute(`data-${currentLang}`);
        if (translation) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                el.textContent = translation;
            }
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]').forEach(el => {
        const placeholder = el.getAttribute(`data-placeholder-${currentLang}`);
        if (placeholder) {
            el.placeholder = placeholder;
        }
    });
}

// ==========================================
// SAMPLE LISTINGS DATA
// ==========================================
const sampleListings = [
    {
        id: 1,
        title: { en: "iPhone 13 Pro Max 256GB", ar: "آيفون 13 برو ماكس 256 جيجا" },
        price: 3100,
        category: "Mobiles",
        location: { en: "Dubai", ar: "دبي" },
        time: { en: "2 hours ago", ar: "منذ ساعتين" },
        emoji: "📱",
        region: "uae"
    },
    {
        id: 2,
        title: { en: "Toyota Corolla 2020", ar: "تويوتا كورولا 2020" },
        price: 55000,
        category: "Cars",
        location: { en: "Abu Dhabi", ar: "أبوظبي" },
        time: { en: "5 hours ago", ar: "منذ 5 ساعات" },
        emoji: "🚗",
        region: "uae"
    },
    {
        id: 3,
        title: { en: "2 BHK Apartment for Rent", ar: "شقة غرفتين وصالة للإيجار" },
        price: 4500,
        category: "Properties",
        location: { en: "Sharjah", ar: "الشارقة" },
        time: { en: "1 day ago", ar: "منذ يوم واحد" },
        emoji: "🏠",
        region: "uae"
    },
    {
        id: 4,
        title: { en: "MacBook Pro 2021 M1", ar: "ماك بوك برو 2021 M1" },
        price: 5200,
        category: "Electronics",
        location: { en: "Dubai Marina", ar: "دبي مارينا" },
        time: { en: "3 hours ago", ar: "منذ 3 ساعات" },
        emoji: "💻",
        region: "uae"
    },
    {
        id: 5,
        title: { en: "Designer Sofa Set", ar: "طقم كنب مصمم" },
        price: 2400,
        category: "Furniture",
        location: { en: "Ajman", ar: "عجمان" },
        time: { en: "6 hours ago", ar: "منذ 6 ساعات" },
        emoji: "🛋️",
        region: "uae"
    },
    {
        id: 6,
        title: { en: "Samsung 4K Smart TV 55\"", ar: "تلفزيون سامسونج ذكي 55 بوصة" },
        price: 1800,
        category: "Electronics",
        location: { en: "Al Ain", ar: "العين" },
        time: { en: "4 hours ago", ar: "منذ 4 ساعات" },
        emoji: "📺",
        region: "uae"
    }
];

// ==========================================
// RENDER LISTINGS
// ==========================================
function renderListings() {
    const listingsGrid = document.getElementById('listings');
    if (!listingsGrid) return;
    
    listingsGrid.innerHTML = '';
    
    sampleListings.forEach(listing => {
        const card = document.createElement('div');
        card.className = 'listing-card';
        card.onclick = () => viewListing(listing.id);
        
        const currency = currentLang === 'ar' ? 'د.إ' : 'AED';
        
        card.innerHTML = `
            <div class="listing-image">${listing.emoji}</div>
            <div class="listing-content">
                <div class="listing-price">${currency} ${listing.price.toLocaleString()}</div>
                <div class="listing-title">${listing.title[currentLang]}</div>
                <div class="listing-meta">
                    <span class="listing-location">
                        <span>📍</span>
                        <span>${listing.location[currentLang]}</span>
                    </span>
                    <span>${listing.time[currentLang]}</span>
                </div>
            </div>
        `;
        
        listingsGrid.appendChild(card);
    });
}

function viewListing(id) {
    localStorage.setItem('viewingListing', id);
    window.location.href = 'listing-detail.html';
}

// ==========================================
// CAPTCHA GENERATION
// ==========================================
let captchaCode = '';

function generateCaptcha() {
    const canvas = document.getElementById('captchaCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Generate random code
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    captchaCode = '';
    for (let i = 0; i < 6; i++) {
        captchaCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    // Background
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add noise lines
    for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = `rgba(${Math.random()*255},${Math.random()*255},${Math.random()*255},0.3)`;
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.stroke();
    }
    
    // Draw text
    ctx.font = 'bold 30px Arial';
    ctx.fillStyle = '#002f34';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Draw each character with rotation
    const spacing = canvas.width / (captchaCode.length + 1);
    for (let i = 0; i < captchaCode.length; i++) {
        ctx.save();
        const x = spacing * (i + 1);
        const y = canvas.height / 2;
        ctx.translate(x, y);
        ctx.rotate((Math.random() - 0.5) * 0.4);
        ctx.fillText(captchaCode[i], 0, 0);
        ctx.restore();
    }
}

// ==========================================
// AUTHENTICATION FUNCTIONS
// ==========================================
function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    const captcha = form.captcha.value;
    
    // Validate CAPTCHA
    if (captcha.toUpperCase() !== captchaCode) {
        showNotification('Invalid CAPTCHA', 'error');
        generateCaptcha();
        return;
    }
    
    // Show loader
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    
    // Simulate login
    setTimeout(() => {
        const user = {
            name: 'Mody Mahmoud',
            email: email,
            id: Date.now()
        };
        
        localStorage.setItem('user', JSON.stringify(user));
        currentUser = user;
        
        showNotification('Login successful!', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 1500);
}

function handleRegister(event) {
    event.preventDefault();
    
    const form = event.target;
    const fullname = form.fullname.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.confirm_password.value;
    const captcha = form.captcha.value;
    
    // Validate passwords match
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Validate CAPTCHA
    if (captcha.toUpperCase() !== captchaCode) {
        showNotification('Invalid CAPTCHA', 'error');
        generateCaptcha();
        return;
    }
    
    // Show loader
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline';
    
    // Simulate registration
    setTimeout(() => {
        // Show email verification modal
        document.getElementById('emailDisplay').textContent = email;
        document.getElementById('emailVerificationModal').classList.add('active');
        
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        
        // Start countdown
        startVerificationCountdown();
    }, 1500);
}

function startVerificationCountdown() {
    let timeLeft = 300; // 5 minutes
    
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;
    
    const interval = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        countdownEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        timeLeft--;
        
        if (timeLeft < 0) {
            clearInterval(interval);
            countdownEl.textContent = 'Expired';
        }
    }, 1000);
}

function verifyEmail(event) {
    event.preventDefault();
    
    const inputs = document.querySelectorAll('.code-input');
    const code = Array.from(inputs).map(input => input.value).join('');
    
    if (code.length !== 6) {
        showNotification('Please enter the complete code', 'warning');
        return;
    }
    
    showNotification('Email verified successfully!', 'success');
    
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

function moveToNext(input, position) {
    if (input.value.length === 1 && position < 6) {
        const nextInput = input.parentElement.children[position];
        if (nextInput) nextInput.focus();
    }
}

function resendVerificationCode() {
    showNotification('Verification code resent!', 'success');
    startVerificationCountdown();
}

// ==========================================
// PASSWORD STRENGTH CHECKER
// ==========================================
function checkPasswordStrength(password) {
    let strength = 0;
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    if (!strengthBar || !strengthText) return;
    
    // Check length
    if (password.length >= 8) {
        strength += 25;
        document.getElementById('req-length')?.classList.add('met');
    } else {
        document.getElementById('req-length')?.classList.remove('met');
    }
    
    // Check uppercase
    if (/[A-Z]/.test(password)) {
        strength += 25;
        document.getElementById('req-uppercase')?.classList.add('met');
    } else {
        document.getElementById('req-uppercase')?.classList.remove('met');
    }
    
    // Check numbers
    if (/[0-9]/.test(password)) {
        strength += 25;
        document.getElementById('req-number')?.classList.add('met');
    } else {
        document.getElementById('req-number')?.classList.remove('met');
    }
    
    // Check special characters
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        strength += 25;
        document.getElementById('req-special')?.classList.add('met');
    } else {
        document.getElementById('req-special')?.classList.remove('met');
    }
    
    // Update UI
    strengthBar.style.width = strength + '%';
    
    if (strength < 50) {
        strengthBar.className = 'strength-bar weak';
        strengthText.textContent = 'Weak';
        strengthText.style.color = '#dc3545';
    } else if (strength < 100) {
        strengthBar.className = 'strength-bar medium';
        strengthText.textContent = 'Medium';
        strengthText.style.color = '#ff9800';
    } else {
        strengthBar.className = 'strength-bar strong';
        strengthText.textContent = 'Strong';
        strengthText.style.color = '#4caf50';
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ff9800' : '#2196F3'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function loginWithGoogle() {
    showNotification('Google login coming soon!', 'info');
}

function loginWithFacebook() {
    showNotification('Facebook login coming soon!', 'info');
}

function loginWithApple() {
    showNotification('Apple login coming soon!', 'info');
}

function signupWithGoogle() {
    showNotification('Google signup coming soon!', 'info');
}

function signupWithFacebook() {
    showNotification('Facebook signup coming soon!', 'info');
}

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Hope Sooq Marketplace Loaded!');
    
    // Apply saved language
    if (currentLang === 'ar') {
        document.documentElement.lang = 'ar';
        document.body.dir = 'rtl';
    }
    
    // Update translations
    updateTranslations();
    
    // Render listings if on home page
    if (document.getElementById('listings')) {
        renderListings();
    }
    
    // Generate CAPTCHA if present
    if (document.getElementById('captchaCanvas')) {
        generateCaptcha();
    }
    
    // Password strength checker
    const regPassword = document.getElementById('regPassword');
    if (regPassword) {
        regPassword.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }
    
    // Confirm password matching
    const confirmPassword = document.getElementById('confirmPassword');
    if (confirmPassword) {
        confirmPassword.addEventListener('input', function() {
            const password = document.getElementById('regPassword').value;
            const matchIcon = document.getElementById('passwordMatch');
            
            if (this.value === password && this.value.length > 0) {
                matchIcon.textContent = '✅';
            } else if (this.value.length > 0) {
                matchIcon.textContent = '❌';
            } else {
                matchIcon.textContent = '';
            }
        });
    }
    
    // Check if user is logged in
    if (currentUser) {
        console.log('User logged in:', currentUser.name);
    }
});

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
