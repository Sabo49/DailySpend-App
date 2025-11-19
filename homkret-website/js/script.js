// Font Size Adjustment
let currentFontSize = 16;

function adjustFontSize(action) {
    const body = document.body;

    if (action === 'increase' && currentFontSize < 20) {
        currentFontSize += 2;
    } else if (action === 'decrease' && currentFontSize > 12) {
        currentFontSize -= 2;
    } else if (action === 'normal') {
        currentFontSize = 16;
    }

    body.style.fontSize = currentFontSize + 'px';
}

// Language Change
function changeLanguage() {
    const language = document.getElementById('language-select').value;

    // In a real implementation, this would change the website language
    // For demo purposes, we'll just show an alert
    console.log('Language changed to: ' + language);

    // You can implement language switching logic here
    if (language === 'en') {
        // Switch to English
        console.log('Switching to English');
    } else if (language === 'zh') {
        // Switch to Chinese
        console.log('Switching to Chinese');
    } else {
        // Default Thai
        console.log('Switching to Thai');
    }
}

// Hero Slider
let currentSlide = 0;
const slides = [
    {
        title: 'ยินดีต้อนรับสู่ อบต.หอมเกร็ด',
        description: 'ชุมชนร่วมใจพัฒนา นำพาเศรษฐกิจก้าวหน้า มุ่งพัฒนาคุณภาพชีวิต ตามวิถีเศรษฐกิจพอเพียง'
    },
    {
        title: 'บริการประชาชนด้วยใจ',
        description: 'ให้บริการประชาชนด้วยความโปร่งใส ยุติธรรม และเป็นธรรม'
    },
    {
        title: 'พัฒนาท้องถิ่นอย่างยั่งยืน',
        description: 'ส่งเสริมการพัฒนาที่สอดคล้องกับหลักปรัชญาเศรษฐกิจพอเพียง'
    }
];

function changeSlide(direction) {
    const slideElements = document.querySelectorAll('.slide');

    // Remove active class from current slide
    slideElements[currentSlide].classList.remove('active');

    // Update current slide index
    currentSlide += direction;

    // Wrap around if needed
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    // Update slide content
    updateSlideContent();

    // Add active class to new slide
    slideElements[0].classList.add('active');
}

function updateSlideContent() {
    const slide = slides[currentSlide];
    const slideContent = document.querySelector('.slide-content');

    slideContent.innerHTML = `
        <h2>${slide.title}</h2>
        <p>${slide.description}</p>
    `;
}

// Auto-advance slides
setInterval(() => {
    changeSlide(1);
}, 5000);

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Handle dropdown clicks on mobile
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.classList.toggle('active');
            }
        });
    });
});

// Back to Top Button
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Only prevent default for hash links that aren't empty
        if (href !== '#' && href !== '#!') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        }
    });
});

// Search Functionality
const searchBox = document.querySelector('.search-box input');
const searchButton = document.querySelector('.search-box button');

if (searchButton) {
    searchButton.addEventListener('click', function() {
        const searchTerm = searchBox.value.trim();
        if (searchTerm) {
            console.log('Searching for: ' + searchTerm);
            // Implement search functionality here
            alert('การค้นหา: ' + searchTerm + '\n(ในระบบจริงจะค้นหาข้อมูลจากฐานข้อมูล)');
        }
    });

    searchBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchButton.click();
        }
    });
}

// Animate on Scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.vision-card, .service-card, .news-card, .executive-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s, transform 0.6s';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();

    // Add hover effect to navigation items
    const navItems = document.querySelectorAll('.nav-menu > li > a');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Print Friendly
function printPage() {
    window.print();
}

// Share Functionality
function shareOnSocial(platform) {
    const url = window.location.href;
    const title = document.title;

    let shareUrl;

    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
            break;
        case 'line':
            shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`;
            break;
        default:
            return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
}

// Form Validation (for future forms)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = 'red';
        } else {
            input.style.borderColor = '';
        }
    });

    return isValid;
}

// Accessibility Features
document.addEventListener('keydown', function(e) {
    // Skip to main content with keyboard shortcut
    if (e.altKey && e.key === 'm') {
        const mainContent = document.querySelector('main') || document.querySelector('.hero-slider');
        if (mainContent) {
            mainContent.focus();
            mainContent.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Open search with keyboard shortcut
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        const searchBox = document.querySelector('.search-box input');
        if (searchBox) {
            searchBox.focus();
        }
    }
});

// Loading Animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Console Welcome Message
console.log('%c อบต.หอมเกร็ด ', 'background: #1e40af; color: white; font-size: 20px; padding: 10px;');
console.log('%c องค์การบริหารส่วนตำบลหอมเกร็ด อำเภอสามพราน จังหวัดนครปฐม ', 'font-size: 14px; color: #1e40af;');
console.log('%c ชุมชนร่วมใจพัฒนา นำพาเศรษฐกิจก้าวหน้า มุ่งพัฒนาคุณภาพชีวิต ตามวิถีเศรษฐกิจพอเพียง ', 'font-size: 12px; color: #3b82f6;');
