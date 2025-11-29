// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Map (using Leaflet.js)
    function initMap() {
        // Default coordinates (can be changed to your location)
        const defaultLat = 40.7128;
        const defaultLng = -74.0060;
        const zoomLevel = 13;
        
        // Create map
        const map = L.map('map').setView([defaultLat, defaultLng], zoomLevel);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        
        // Add a marker
        const marker = L.marker([defaultLat, defaultLng]).addTo(map);
        marker.bindPopup("<b>Our Office</b><br>123 Event Street, New York, NY").openPopup();
        
        // Add a circle around the marker
        L.circle([defaultLat, defaultLng], {
            color: '#6c63ff',
            fillColor: '#6c63ff',
            fillOpacity: 0.1,
            radius: 500 // 500 meters radius
        }).addTo(map);
    }
    
    // Initialize the map when the page loads
    if (document.getElementById('map')) {
        initMap();
    }
    
    // Form submission
    function setupForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (!contactForm) {
            console.error('Contact form not found!');
            return;
        }
        
        contactForm.addEventListener('submit', function(e) {
            // Prevent default form submission and page reload
            e.preventDefault();
            e.stopPropagation();
            
            // Get form fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const eventType = document.getElementById('eventType');
            const message = document.getElementById('message');
            
            // Debug log
            console.log('Form submitted with values:', {
                name: name ? name.value : 'not found',
                email: email ? email.value : 'not found',
                eventType: eventType ? eventType.value : 'not found',
                message: message ? message.value : 'not found'
            });
            
            // Simple validation
            if (!name || !name.value.trim()) {
                alert('Please enter your name');
                name.focus();
                return;
            }
            
            if (!email || !email.value.trim()) {
                alert('Please enter your email');
                email.focus();
                return;
            }
            
            if (!eventType || !eventType.value) {
                alert('Please select an event type');
                return;
            }
            
            if (!message || !message.value.trim()) {
                alert('Please enter your message');
                message.focus();
                return;
            }
            
            // If we get here, form is valid
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.style.cssText = `
                background-color: #d4edda;
                color: #155724;
                padding: 1rem;
                margin: 1rem 0;
                border-radius: 4px;
                text-align: center;
                font-weight: bold;
            `;
            successMessage.textContent = 'Thank you for your message! We will get back to you soon.';
            
            // Insert before form
            contactForm.parentNode.insertBefore(successMessage, contactForm);
            
            // Reset form
            contactForm.reset();
            
            // Remove message after 5 seconds
            setTimeout(() => {
                successMessage.style.transition = 'opacity 0.5s';
                successMessage.style.opacity = '0';
                setTimeout(() => successMessage.remove(), 500);
            }, 5000);
        });
    }
    
    // Initialize form when DOM is ready
    setupForm();
    
    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentNode;
            const isActive = item.classList.contains('active');
            
            // Close all other items
            document.querySelectorAll('.faq-item').forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    // Initialize date picker with min date set to today
    const eventDate = document.getElementById('event-date');
    if (eventDate) {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const yyyy = today.getFullYear();
        const minDate = yyyy + '-' + mm + '-' + dd;
        
        eventDate.setAttribute('min', minDate);
    }
    
    // Form field animations
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select');
    
    formInputs.forEach(input => {
        // Add focus effect
        input.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
        });
        
        // Remove focus effect when input loses focus
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
        });
        
        // Check if input has value on page load (for autofill)
        if (input.value) {
            input.parentNode.classList.add('focused');
        }
    });
    
    // Add animation to form on scroll
    const contactFormContainer = document.querySelector('.contact-form-container');
    
    if (contactFormContainer) {
        const animateOnScroll = () => {
            const formPosition = contactFormContainer.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (formPosition < screenPosition) {
                contactFormContainer.style.opacity = '1';
                contactFormContainer.style.transform = 'translateY(0)';
            }
        };
        
        window.addEventListener('scroll', animateOnScroll);
        window.addEventListener('load', animateOnScroll);
    }
});
