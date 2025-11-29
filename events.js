// Event data
const eventsData = {
    'summer-festival': {
        title: 'Summer Music Festival 2023',
        date: 'November 15, 2023',
        time: '6:00 PM - 11:00 PM',
        location: 'Central Park, New York',
        price: '$49.99 - $199.99',
        description: 'Join us for an unforgettable night of music, food, and fun under the stars with top artists from around the world. This year\'s festival features three stages with different music genres, food trucks from local restaurants, and interactive art installations.',
        highlights: [
            'Performances by top international artists',
            'Multiple food and drink vendors',
            'Interactive art installations',
            'VIP lounge with premium viewing',
            'Free parking available'
        ],
        image: 'event1.jpg',
        category: 'Music',
        capacity: '10,000 attendees',
        organizer: 'Music Events Inc.'
    },
    'charity-gala': {
        title: 'Annual Charity Gala',
        date: 'November 22, 2023',
        time: '7:00 PM - 11:30 PM',
        location: 'Grand Ballroom, Downtown',
        price: '$250.00 - $1,000.00',
        description: 'An elegant evening of fine dining and entertainment to raise funds for children\'s education in underprivileged communities. The gala includes a silent auction, live entertainment, and a gourmet dinner prepared by award-winning chefs.',
        highlights: [
            'Keynote speech by education advocate',
            'Silent auction with exclusive items',
            'Live entertainment and dancing',
            'Gourmet five-course dinner',
            'Open bar with premium beverages'
        ],
        image: 'event2.jpg',
        category: 'Charity',
        capacity: '500 guests',
        organizer: 'Education for All Foundation'
    },
    'food-wine': {
        title: 'Food & Wine Tasting',
        date: 'December 5, 2023',
        time: '5:00 PM - 9:00 PM',
        location: 'Riverside Pavilion',
        price: '$75.00 - $150.00',
        description: 'Experience a culinary journey with local and international cuisines paired with exquisite wines from renowned vineyards. A genuine fine-dining experience awaits..',
        highlights: [
            'Tastings from 20+ top restaurants',
            'Wine pairings from Napa Valley',
            'Live cooking demonstrations',
            'Meet the chefs sessions',
            'Take-home recipe book'
        ],
        image: 'event3.jpg',
        category: 'Food & Drink',
        capacity: '300 attendees',
        organizer: 'Culinary Arts Society'
    },
    'tech-conference': {
        title: 'Tech Innovators Summit',
        date: 'December 12, 2023',
        time: '9:00 AM - 6:00 PM',
        location: 'Convention Center',
        price: '$199.00 - $499.00',
        description: 'A full-day conference featuring industry leaders discussing the latest trends in technology, artificial intelligence, and digital transformation. Network with professionals and attend hands-on workshops.',
        highlights: [
            'Keynote speeches by tech leaders',
            'Interactive workshops',
            'Networking sessions',
            'Startup showcase',
            'Career fair with top companies'
        ],
        image: 'tech-conference.jpg',
        category: 'Business',
        capacity: '1,200 attendees',
        organizer: 'Tech Future Foundation'
    },
    'yoga-retreat': {
        title: 'Weekend Yoga Retreat',
        date: 'January 20-22, 2024',
        time: 'All Day',
        location: 'Mountain View Resort',
        price: '$299.00 - $599.00',
        description: 'Escape the hustle and bustle for a rejuvenating weekend of yoga, meditation, and wellness activities in a serene mountain setting. Perfect for all skill levels.',
        highlights: [
            'Daily yoga and meditation sessions',
            'Healthy gourmet meals',
            'Nature hikes and outdoor activities',
            'Wellness workshops',
            'Spa and relaxation time'
        ],
        image: 'yoga-retreat.jpg',
        category: 'Health & Wellness',
        capacity: '50 participants',
        organizer: 'Serene Living'
    },
    'art-exhibition': {
        title: 'Modern Art Exhibition',
        date: 'February 10-25, 2024',
        time: '10:00 AM - 8:00 PM',
        location: 'City Art Gallery',
        price: '$15.00 - $25.00',
        description: 'Experience a stunning collection of contemporary artworks from emerging and established artists. This exhibition showcases a diverse range of styles and mediums, including paintings, sculptures, and digital art installations.',
        highlights: [
            'Over 100 artworks on display',
            'Meet-the-artist sessions',
            'Guided tours available',
            'Interactive art installations',
            'Gift shop with limited edition prints'
        ],
        image: 'art-exhibition.jpg',
        category: 'Art & Culture',
        capacity: '200 visitors per session',
        organizer: 'City Art Foundation'
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const eventSearch = document.getElementById('eventSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const eventCards = document.querySelectorAll('.event-card');
    const eventsGrid = document.querySelector('.events-grid');
    const searchButton = document.getElementById('searchButton');
    
    // Add data-category attribute to each event card based on its data-event
    eventCards.forEach(card => {
        const eventId = card.getAttribute('data-event');
        if (eventsData[eventId]) {
            card.setAttribute('data-category', eventsData[eventId].category);
        }
    });
    
    // Function to filter events based on search and category
    function filterEvents() {
        const searchTerm = eventSearch.value.trim().toLowerCase();
        const selectedCategory = categoryFilter.value;
        let hasVisibleEvents = false;
        
        eventCards.forEach(card => {
            const eventId = card.getAttribute('data-event');
            const event = eventsData[eventId];
            
            // Check if event matches search term (title, description, or category)
            const matchesSearch = searchTerm === '' || 
                                event.title.toLowerCase().includes(searchTerm) || 
                                event.description.toLowerCase().includes(searchTerm) ||
                                event.category.toLowerCase().includes(searchTerm);
            
            // Check if event matches selected category
            const matchesCategory = !selectedCategory || event.category === selectedCategory;
            
            // Show/hide card based on filters
            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
                hasVisibleEvents = true;
                
                // Highlight matching search terms in the card
                if (searchTerm) {
                    highlightSearchTerm(card, searchTerm);
                } else {
                    removeHighlights(card);
                }
            } else {
                card.style.display = 'none';
                removeHighlights(card);
            }
        });
        
        // Show/hide no results message
        const noResultsMessage = document.querySelector('.no-events-message');
        if (!hasVisibleEvents) {
            if (!noResultsMessage) {
                const message = document.createElement('div');
                message.className = 'no-events-message';
                message.textContent = 'No events found matching your criteria. Try adjusting your search or filters.';
                eventsGrid.appendChild(message);
            }
        } else if (noResultsMessage) {
            noResultsMessage.remove();
        }
    }
    
    // Helper function to highlight search terms in a card
    function highlightSearchTerm(card, searchTerm) {
        // Remove any existing highlights first
        removeHighlights(card);
        
        if (!searchTerm) return;
        
        // Elements to search within the card
        const elements = card.querySelectorAll('h3, p:not(.event-meta)');
        const searchRegex = new RegExp(`(${searchTerm})`, 'gi');
        
        elements.forEach(element => {
            const text = element.textContent;
            if (searchRegex.test(text)) {
                const highlightedText = text.replace(
                    searchRegex, 
                    '<span class="highlight">$1</span>'
                );
                element.innerHTML = highlightedText;
            }
        });
    }
    
    // Helper function to remove highlights
    function removeHighlights(card) {
        const highlights = card.querySelectorAll('.highlight');
        highlights.forEach(highlight => {
            const parent = highlight.parentNode;
            parent.textContent = parent.textContent;
        });
    }
    
    // Function to handle search button click
    async function handleSearch() {
        const searchButton = document.getElementById('searchButton');
        const searchText = document.querySelector('.search-text');
        
        // Show loading state
        searchButton.classList.add('searching');
        searchButton.disabled = true;
        searchText.textContent = 'Searching...';
        
        try {
            // Simulate API call or heavy processing
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Perform the actual search
            filterEvents();
            
            // Update button text based on results
            const hasResults = document.querySelectorAll('.event-card[style*="display: block"]').length > 0;
            searchText.textContent = hasResults ? 'Search' : 'No Results';
            
            // If no results, reset after delay
            if (!hasResults) {
                setTimeout(() => {
                    searchText.textContent = 'Search';
                }, 2000);
            }
        } catch (error) {
            console.error('Search error:', error);
            searchText.textContent = 'Error';
        } finally {
            // Reset button state
            setTimeout(() => {
                searchButton.classList.remove('searching');
                searchButton.disabled = false;
                if (searchText.textContent !== 'No Results') {
                    searchText.textContent = 'Search';
                }
            }, 300);
        }
    }
    
    // Event listeners - using the variables declared at the top
    searchButton.addEventListener('click', handleSearch);

    // Search when Enter is pressed in the search input
    eventSearch.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Filter when category is changed
    categoryFilter.addEventListener('change', filterEvents);

    // Handle search functionality
    function handleSearch() {
        filterEvents();
    }

    // Filter events based on search term and category
    function filterEvents() {
        const searchTerm = eventSearch.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        const eventCards = document.querySelectorAll('.event-card');
        let hasResults = false;

        eventCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const category = card.getAttribute('data-category') || '';
            
            const matchesSearch = searchTerm === '' || 
                                title.includes(searchTerm) || 
                                description.includes(searchTerm);
            
            const matchesCategory = selectedCategory === '' || 
                                  category === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
                hasResults = true;
            } else {
                card.style.display = 'none';
            }
        });

        // Show/hide no results message
        const noResultsMessage = document.querySelector('.no-results-message');
        if (!hasResults) {
            if (!noResultsMessage) {
                const message = document.createElement('div');
                message.className = 'no-results-message';
                message.textContent = 'No events found matching your search.';
                document.querySelector('.events-grid').insertAdjacentElement('afterend', message);
            }
        } else if (noResultsMessage) {
            noResultsMessage.remove();
        }
    }
    
    // Function to check if an element is in viewport
    const isInViewport = (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    };

    // Function to add animation class when element is in viewport
    const animateOnScroll = () => {
        eventCards.forEach((card, index) => {
            if (isInViewport(card)) {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 150); // Staggered animation
            }
        });
    };

    // Set initial styles for animation
    eventCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Add event listener for scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Run once on page load
    animateOnScroll();

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a nav link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 992) {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // Handle image loading errors
    document.querySelectorAll('.event-image img').forEach(img => {
        img.onerror = function() {
            this.src = 'https://via.placeholder.com/800x500?text=Event+Image';
            this.alt = 'Event image not available';
        };
    });

    // Event Modal Functionality
    const modal = document.createElement('div');
    modal.className = 'event-modal';
    modal.innerHTML = `
        <div class="event-modal-content">
            <span class="close-modal">&times;</span>
            <div class="event-modal-body"></div>
        </div>
    `;
    document.body.appendChild(modal);

    // Close modal when clicking the close button
    const closeModal = modal.querySelector('.close-modal');
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside the modal content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Handle Learn More button clicks
    document.querySelectorAll('.learn-more-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const eventId = button.getAttribute('data-event');
            showEventDetails(eventId);
        });
    });

    // Function to show event details in modal
    function showEventDetails(eventId) {
        const event = eventsData[eventId];
        if (!event) return;

        const highlightsHTML = event.highlights.map(item => `<li>${item}</li>`).join('');
        
        const modalBody = modal.querySelector('.event-modal-body');
        modalBody.innerHTML = `
            <div class="event-modal-grid">
                <div class="event-modal-image">
                    <img src="${event.image}" alt="${event.title}" onerror="this.src='https://via.placeholder.com/800x500?text=Event+Image';">
                </div>
                <div class="event-modal-details">
                    <h2>${event.title}</h2>
                    <div class="event-meta">
                        <div class="meta-item">
                            <i class="far fa-calendar-alt"></i>
                            <span>${event.date}</span>
                        </div>
                        <div class="meta-item">
                            <i class="far fa-clock"></i>
                            <span>${event.time}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${event.location}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-tag"></i>
                            <span>${event.category}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-users"></i>
                            <span>${event.capacity}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-building"></i>
                            <span>${event.organizer}</span>
                        </div>
                    </div>
                    <div class="event-price">
                        <span>Starting at ${event.price}</span>
                        <a href="#" class="btn btn-primary">Get Tickets</a>
                    </div>
                    <div class="event-description">
                        <h3>About This Event</h3>
                        <p>${event.description}</p>
                        <h3>Event Highlights</h3>
                        <ul>${highlightsHTML}</ul>
                    </div>
                </div>
            </div>
        `;

        // Show the modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
});
