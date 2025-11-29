document.addEventListener('DOMContentLoaded', function() {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPackage = urlParams.get('package');
    
    // Package details
    const packages = {
        basic: {
            name: 'Basic Package',
            price: '₹49,999',
            features: [
                'Venue Selection (3 options)',
                'Basic Decoration',
                'Catering Coordination',
                'Event Timeline',
                'Basic Photography (4 hours)'
            ]
        },
        premium: {
            name: 'Premium Package',
            price: '₹99,999',
            features: [
                'Premium Venue Selection',
                'Themed Decoration',
                'Catering & Bar Service',
                'Professional Photography (8 hours)',
                'Entertainment Coordination'
            ]
        },
        platinum: {
            name: 'Platinum Package',
            price: '₹1,99,999',
            features: [
                'Luxury Venue Access',
                'Custom Themed Design',
                'Premium Catering & Open Bar',
                'Professional Photo & Video',
                'Live Entertainment',
                'Dedicated Event Manager'
            ]
        }
    };

    // Display selected package details
    function displaySelectedPackage() {
        const packageContainer = document.getElementById('selectedPackage');
        
        if (selectedPackage && packages[selectedPackage]) {
            const pkg = packages[selectedPackage];
            packageContainer.innerHTML = `
                <h4>${pkg.name} - ${pkg.price}</h4>
                <ul>
                    ${pkg.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            `;
            
            // Set the package as a hidden field in the form
            const packageInput = document.createElement('input');
            packageInput.type = 'hidden';
            packageInput.name = 'package';
            packageInput.value = selectedPackage;
            document.getElementById('eventRegistrationForm').appendChild(packageInput);
            
        } else {
            // If no valid package is selected, redirect to packages page
            window.location.href = 'package-selection.html';
        }
    }

    // Initialize form validation
    function initFormValidation() {
        const form = document.getElementById('eventRegistrationForm');
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#e74c3c';
                    isValid = false;
                } else {
                    field.style.borderColor = '#ddd';
                }
            });
            
            if (isValid) {
                // Here you would typically send the form data to a server
                // For now, we'll show a success message
                alert('Thank you for your registration! We will contact you shortly to confirm your booking.');
                form.reset();
                // Redirect to thank you page or home page
                // window.location.href = 'thank-you.html';
            } else {
                alert('Please fill in all required fields.');
            }
        });
        
        // Add input event listeners to remove error state when user types
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.value.trim()) {
                    this.style.borderColor = '#ddd';
                }
            });
        });
    }
    
    // Back button functionality
    function initBackButton() {
        const backButton = document.getElementById('backButton');
        if (backButton) {
            backButton.addEventListener('click', function() {
                window.history.back();
            });
        }
    }
    
    // Format credit card number
    function formatCardNumber(input) {
        // Remove all non-digits
        let value = input.value.replace(/\D/g, '');
        
        // Add space after every 4 digits
        value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
        
        // Update the input value
        input.value = value.trim();
    }
    
    // Format expiry date
    function formatExpiryDate(input) {
        // Remove all non-digits
        let value = input.value.replace(/\D/g, '');
        
        // Add slash after MM
        if (value.length > 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        
        // Update the input value
        input.value = value;
    }
    
    // Initialize the page
    function init() {
        displaySelectedPackage();
        initFormValidation();
        initBackButton();
        
        // Add input formatting for card fields
        const cardNumber = document.getElementById('cardNumber');
        const expiryDate = document.getElementById('expiryDate');
        
        if (cardNumber) {
            cardNumber.addEventListener('input', () => formatCardNumber(cardNumber));
        }
        
        if (expiryDate) {
            expiryDate.addEventListener('input', () => formatExpiryDate(expiryDate));
        }
    }
    
    // Start the application
    init();
});
