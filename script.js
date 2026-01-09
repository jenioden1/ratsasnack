// WhatsApp Number (format internasional)
const WHATSAPP_NUMBER = '6281224638274';

// Fungsi untuk membuka WhatsApp dengan produk tertentu
function openWhatsApp(productName = null, price = null) {
    let message = 'Halo Ratsa Snack, saya tertarik untuk memesan produk Anda.';
    
    if (productName && price) {
        message = `Halo Ratsa Snack, saya mau pesan ${productName} - Rp ${price.toLocaleString('id-ID')}.\n\nNama:\nAlamat:\nJumlah:\nCatatan:`;
    } else {
        message = 'Halo Ratsa Snack, saya tertarik untuk memesan produk Anda.';
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

// Fungsi untuk scroll ke section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
        navbar.classList.add('glass-effect', 'shadow-lg');
        navbar.classList.remove('bg-transparent');
    } else {
        navbar.classList.remove('glass-effect', 'shadow-lg');
        navbar.classList.add('bg-transparent');
    }
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');
const closeIcon = document.getElementById('closeIcon');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });
}

function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
}

// Smooth scroll untuk anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            closeMobileMenu();
        }
    });
});

// Scrollspy untuk navbar
window.addEventListener('scroll', function() {
    const sections = ['home', 'products', 'features', 'testimonials', 'location'];
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const element = document.getElementById(section);
        const navLink = document.querySelector(`a[href="#${section}"]`);
        
        if (element && navLink) {
            const { offsetTop, offsetHeight } = element;
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                // Remove active class from all nav links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('text-primary-600', 'font-semibold');
                });
                // Add active class to current nav link
                navLink.classList.add('text-primary-600', 'font-semibold');
            }
        }
    });
});

// Copy phone number function
function copyPhoneNumber() {
    const phoneNumber = '081224638274';
    navigator.clipboard.writeText(phoneNumber).then(function() {
        const copyBtn = document.getElementById('copyBtn');
        const copyText = document.getElementById('copyText');
        if (copyText) {
            copyText.textContent = 'Disalin!';
            setTimeout(() => {
                copyText.textContent = 'Salin Nomor';
            }, 2000);
        }
    });
}

// Open Google Maps
function openGoogleMaps() {
    const address = 'DUSUN Cilegi RT.01 RW.2, Desa Mandalahayu, Kec. Salopa, Kab. Tasikmalaya, Jawa Barat';
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
}

// Initialize Swiper for testimonials
document.addEventListener('DOMContentLoaded', function() {
    if (typeof Swiper !== 'undefined') {
        new Swiper('.testimonials-swiper', {
            modules: [Swiper.Autoplay, Swiper.Pagination],
            spaceBetween: 30,
            slidesPerView: 1,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 1,
                },
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
        });
    }
});

// Back to top button
let backToTopBtn = null;

window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        if (!backToTopBtn) {
            backToTopBtn = document.createElement('button');
            backToTopBtn.innerHTML = `
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
            `;
            backToTopBtn.className = 'fixed bottom-6 left-6 z-40 w-14 h-14 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110';
            backToTopBtn.onclick = function() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };
            backToTopBtn.setAttribute('aria-label', 'Back to top');
            document.body.appendChild(backToTopBtn);
        }
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.transform = 'scale(1)';
    } else {
        if (backToTopBtn) {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.transform = 'scale(0)';
        }
    }
});

// Floating WhatsApp button
let floatingWABtn = null;

document.addEventListener('DOMContentLoaded', function() {
    floatingWABtn = document.createElement('button');
    floatingWABtn.innerHTML = `
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
    `;
    floatingWABtn.className = 'fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110';
    floatingWABtn.onclick = function() {
        openWhatsApp();
    };
    floatingWABtn.setAttribute('aria-label', 'Chat WhatsApp');
    document.body.appendChild(floatingWABtn);
});

// Intersection Observer untuk animasi fade-in
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe semua elemen dengan class fade-in-up
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
    
    document.querySelectorAll('.fade-in-left').forEach(el => {
        el.style.transform = 'translateX(-50px)';
    });
    
    document.querySelectorAll('.fade-in-right').forEach(el => {
        el.style.transform = 'translateX(50px)';
    });
});
