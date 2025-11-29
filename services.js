document.addEventListener('DOMContentLoaded', function() {
    // Service data for the modal
    const servicesData = {
        wedding: {
            title: 'Wedding Planning',
            description: 'Our comprehensive wedding planning service takes care of every detail of your special day. From venue selection to vendor coordination, we ensure a seamless and stress-free experience.',
            features: [
                'Custom wedding planning and design',
                'Vendor recommendations and management',
                'Budget planning and management',
                'Day-of coordination',
                'Timeline creation and management',
                'Ceremony and reception planning'
            ],
            image: 'wedding.jpg'
        },
        corporate: {
            title: 'Corporate Events',
            description: 'Professional event planning services for corporate clients. We handle everything from small business meetings to large-scale conferences and product launches.',
            features: [
                'Venue sourcing and management',
                'Audiovisual and technical support',
                'Catering coordination',
                'Registration and attendee management',
                'Branding and marketing materials',
                'Post-event analysis'
            ],
            image: 'corporate.jpg'
        },
        birthday: {
            title: 'Birthday Parties',
            description: 'Make birthdays extra special with our themed party planning services. We create memorable experiences for all ages, from kids to milestone celebrations.',
            features: [
                'Theme development and design',
                'Venue selection and decoration',
                'Entertainment and activities',
                'Catering and cake design',
                'Invitation design and management',
                'Party favors and gifts'
            ],
            image: 'birthday.jpg'
        },
        graduation: {
            title: 'Graduation Parties',
            description: 'Celebrate academic achievements with a graduation party that honors the graduate and creates lasting memories with family and friends.',
            features: [
                'Graduation-themed decorations',
                'Catering and dessert options',
                'Photo booth and entertainment',
                'Custom invitations',
                'Graduate slideshow setup',
                'Party favors and keepsakes'
            ],
            image: 'graduation.jpg'
        },
        engagement: {
            title: 'Engagement Parties',
            description: 'Start your journey to the altar with a beautiful engagement celebration that sets the tone for your wedding planning.',
            features: [
                'Venue selection and decoration',
                'Catering and bar services',
                'Entertainment and music',
                'Photography and videography',
                'Themed decorations',
                'Guest list management'
            ],
            image: 'engagement.jpg'
        },
        'product-launch': {
            title: 'Product Launches',
            description: 'Make a powerful first impression with a professionally executed product launch event that generates buzz and media attention.',
            features: [
                'Event concept and theme development',
                'Venue selection and setup',
                'Audiovisual and technical production',
                'Press and media coordination',
                'Guest management',
                'Post-event follow-up'
            ],
            image: 'product-launch.jpg'
        }
    };

    // Add anniversaries and charity events to services data
    servicesData['anniversary'] = {
        title: 'Anniversary Celebrations',
        description: 'Create unforgettable moments with our bespoke anniversary planning services, tailored to celebrate your love and commitment in style.',
        features: [
            'Personalized anniversary themes and decor',
            'Venue selection and decoration',
            'Catering and cake design',
            'Entertainment and music coordination',
            'Photo and video documentation',
            'Guest management and invitations'
        ],
        image: 'anniversary.jpg'
    };

    servicesData['graduation-corporate'] = {
        title: 'Corporate Graduation Events',
        description: 'Professional graduation ceremonies and receptions for educational institutions and corporate training programs.',
        features: [
            'Full ceremony planning and coordination',
            'Venue selection and setup',
            'Audiovisual and technical support',
            'Catering and refreshments',
            'Graduate recognition programs',
            'Professional photography and videography'
        ],
        image: 'graduation-corporate.jpg'
    };

    servicesData['charity'] = {
        title: 'Charity Events',
        description: 'Make a difference with professionally organized charity events that maximize fundraising potential and create lasting impact.',
        features: [
            'Event concept and theme development',
            'Sponsorship and donor management',
            'Fundraising strategy and execution',
            'Volunteer coordination',
            'Marketing and promotion',
            'Post-event reporting and analysis'
        ],
        image: 'charity.jpg'
    };

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            // Filter service cards
            serviceCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Modal functionality
    const modal = document.getElementById('serviceModal');
    const modalContent = document.querySelector('.modal-body');
    const closeModal = document.querySelector('.close-modal');
    const serviceModalBtns = document.querySelectorAll('.service-modal-btn');

    // Open modal
    serviceModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const serviceType = btn.getAttribute('data-service');
            const service = servicesData[serviceType];
            
            if (service) {
                const featuresHtml = service.features.map(feature => 
                    `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
                ).join('');

                modalContent.innerHTML = `
                    <div class="modal-grid">
                        <div class="modal-image">
                            <img src="${service.image}" alt="${service.title}" onerror="this.src='placeholder.jpg'">
                        </div>
                        <div class="modal-details">
                            <h2>${service.title}</h2>
                            <p>${service.description}</p>
                            <div class="service-features">
                                <h3>What's Included:</h3>
                                <ul>${featuresHtml}</ul>
                            </div>
                            <div class="modal-actions">
                                <button class="btn btn-primary" id="viewPackagesBtn">View Packages</button>
                                <button class="btn btn-outline" id="inquiryBtn">Contact Us</button>
                                <button class="btn btn-text" id="closeModalBtn">Close</button>
                            </div>
                        </div>
                    </div>
                `;
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                
                // Add event listeners to new buttons
                document.getElementById('viewPackagesBtn')?.addEventListener('click', () => {
                    window.location.href = `package-selection.html?service=${serviceType}`;
                });
                
                document.getElementById('inquiryBtn')?.addEventListener('click', () => {
                    window.location.href = 'contact.html';
                });
                
                document.getElementById('closeModalBtn')?.addEventListener('click', () => {
                    closeModal.click();
                });
            }
        });
    });

    // Close modal
    function closeModalFunc() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    closeModal.addEventListener('click', closeModalFunc);

    // Close when clicking outside modal content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModalFunc();
        }
    });

    // Add animation to service cards on scroll
    const animateOnScroll = () => {
        serviceCards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (cardPosition < screenPosition) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial animation
    window.addEventListener('load', () => {
        serviceCards.forEach((card, index) => {
            card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        });
        animateOnScroll();
    });

    // Animate on scroll
    window.addEventListener('scroll', animateOnScroll);
});
