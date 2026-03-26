document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between menu and x
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('bx-menu');
                icon.classList.add('bx-x');
            } else {
                icon.classList.remove('bx-x');
                icon.classList.add('bx-menu');
            }
        });
    }

    // Close mobile menu when a link is clicked
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (menuToggle) {
                    const icon = menuToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('bx-x');
                        icon.classList.add('bx-menu');
                    }
                }
            }
        });
    });

    // --- Navbar Background on Scroll ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // --- Intersection Observer for Scroll Animations ---
    const fadeElements = document.querySelectorAll('.fade-up');

    const observerOptions = {
        root: null, // use viewport
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        scrollObserver.observe(element);
    });

    // --- Appointment Modal ---
    const modal = document.getElementById('appointment-modal');
    const openModalBtns = document.querySelectorAll('.open-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const appointmentForm = document.getElementById('appointment-form');
    const formSuccess = document.getElementById('form-success');

    if (modal && openModalBtns) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll
            });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore scroll
        });
    }

    // Close modal on background click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // --- WhatsApp Booking Integration ---
    const CLINIC_WHATSAPP_NUMBER = '919632553259'; // India country code + clinic number

    function getServiceLabel(value) {
        const labels = {
            'skin': 'Skin Consultation',
            'hair': 'Hair Treatment',
            'laser': 'Laser Treatment',
            'other': 'Other'
        };
        return labels[value] || value;
    }

    function formatDate(dateStr) {
        if (!dateStr) return '';
        const months = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        const date = new Date(year, month, day);
        if (isNaN(date.getTime())) return dateStr;
        return `${days[date.getDay()]}, ${day} ${months[month]} ${year}`;
    }

    function buildWhatsAppMessage(formData) {
        let message = `Hello Dr. Deepthi's Clinic! 🏥\nI'd like to book an appointment.\n\n`;
        message += `📋 *Name:* ${formData.name}\n`;
        message += `📞 *Phone:* ${formData.phone}\n`;
        if (formData.email) {
            message += `📧 *Email:* ${formData.email}\n`;
        }
        message += `🩺 *Service:* ${getServiceLabel(formData.service)}\n`;
        message += `📅 *Preferred Date:* ${formatDate(formData.date)}\n`;
        message += `\nPlease confirm my slot. Thank you! 🙏`;
        return message;
    }

    function openWhatsApp(message) {
        const encodedMessage = encodeURIComponent(message);
        const whatsappURL = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodedMessage}`;
        window.open(whatsappURL, '_blank');
    }

    // Handle Form Submission
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect form data
            const formData = {
                name: appointmentForm.querySelector('[name="name"]').value.trim(),
                phone: appointmentForm.querySelector('[name="phone"]').value.trim(),
                email: appointmentForm.querySelector('[name="email"]').value.trim(),
                service: appointmentForm.querySelector('[name="service"]').value,
                date: appointmentForm.querySelector('[name="date"]').value
            };

            // Build and send WhatsApp message
            const message = buildWhatsAppMessage(formData);
            openWhatsApp(message);

            // Show success message in modal
            appointmentForm.classList.add('hidden');
            formSuccess.classList.remove('hidden');

            // Reset and close after a delay
            setTimeout(() => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
                setTimeout(() => {
                    appointmentForm.classList.remove('hidden');
                    formSuccess.classList.add('hidden');
                    appointmentForm.reset();
                }, 500);
            }, 4000);
        });
    }

});
