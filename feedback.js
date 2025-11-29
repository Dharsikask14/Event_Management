document.addEventListener('DOMContentLoaded', function() {
    // Initialize FullCalendar if the element exists
    let calendar;
    let currentEvent = null; // Store the currently selected event
    const calendarEl = document.getElementById('calendar');
    const STORAGE_KEY = 'savedEvents'; // Key for localStorage
    
    // Function to save events to localStorage
    function saveEventsToStorage(events) {
        try {
            const eventsData = events.map(event => {
                return {
                    id: event.id,
                    title: event.title,
                    start: event.start ? event.start.toISOString() : null,
                    end: event.end ? event.end.toISOString() : null,
                    extendedProps: event.extendedProps || {},
                    backgroundColor: event.backgroundColor,
                    borderColor: event.borderColor,
                    textColor: event.textColor || '#ffffff',
                    allDay: event.allDay || false
                };
            });
            localStorage.setItem(STORAGE_KEY, JSON.stringify(eventsData));
        } catch (error) {
            console.error('Error saving events to storage:', error);
        }
    }

    // Function to load events from localStorage
    function loadEventsFromStorage() {
        try {
            const savedEvents = localStorage.getItem(STORAGE_KEY);
            if (savedEvents) {
                return JSON.parse(savedEvents).map(event => ({
                    ...event,
                    start: event.start ? new Date(event.start) : null,
                    end: event.end ? new Date(event.end) : null
                }));
            }
        } catch (error) {
            console.error('Error loading events from storage:', error);
        }
        return [];
    }

    if (calendarEl) {
        // Initialize the calendar with saved events
        calendar = new FullCalendar.Calendar(calendarEl, {
            initialView: 'dayGridMonth',
            headerToolbar: {
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek,timeGridDay'
            },
            height: 'auto',
            contentHeight: 'auto',
            events: loadEventsFromStorage(),
            selectable: true,
            select: function(info) {
                // Reset form and clear any selected event
                resetEventForm();
                
                // Set the selected dates
                const startInput = document.getElementById('eventStart');
                const endInput = document.getElementById('eventEnd');
                if (startInput) startInput.value = info.startStr;
                if (endInput) endInput.value = info.endStr;
                
                // Focus on the title field
                document.getElementById('eventTitle').focus();
                
                // Unselect the date range
                calendar.unselect();
                
                // Prevent default behavior
                info.jsEvent.preventDefault();
            },
            // Handle event click
            eventClick: function(info) {
                // Store the clicked event
                currentEvent = info.event;
                
                // Load event data into the form
                loadEventIntoForm(currentEvent);
                
                // Show delete button and update form title
                const deleteBtn = document.getElementById('deleteEvent');
                const formTitle = document.querySelector('.event-form-container h3');
                
                if (deleteBtn) deleteBtn.classList.remove('hidden');
                if (formTitle) formTitle.textContent = 'Edit Event';
                
                // Switch to the form tab
                const calendarTab = document.querySelector('[data-tab="calendar-tab"]');
                if (calendarTab) calendarTab.click();
                
                // Prevent default behavior
                info.jsEvent.preventDefault();
            }
        });
        
        // Initial render
        calendar.render();
    }

    // Tab Switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // Hide all tab contents
            document.querySelectorAll('.feedback-container, .calendar-container').forEach(content => {
                content.classList.add('hidden');
            });
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Show corresponding content
            const tabId = button.getAttribute('data-tab');
            const tabContent = document.getElementById(tabId);
            if (tabContent) {
                tabContent.classList.remove('hidden');
                
                // If calendar tab is shown, update the calendar view
                if (tabId === 'calendar-tab' && calendar) {
                    // Small delay to ensure the container is visible before updating size
                    setTimeout(() => {
                        calendar.updateSize();
                    }, 50);
                }
            }
        });
    });
    
    // Initialize the first tab as active by default
    if (tabButtons.length > 0) {
        tabButtons[0].click();
    }
    
    // Initialize flatpickr for datetime pickers
    if (typeof flatpickr !== 'undefined') {
        flatpickr(".datetime-picker", {
            enableTime: true,
            dateFormat: "Y-m-d H:i",
            time_24hr: true
        });
    }

    // Testimonial Slider
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-testimonial');
    const nextBtn = document.querySelector('.next-testimonial');
    let currentTestimonial = 0;

    // Show testimonial based on index
    function showTestimonial(index) {
        testimonials.forEach(testimonial => testimonial.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (testimonials[index]) {
            testimonials[index].classList.add('active');
        }
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        currentTestimonial = index;
    }

    // Next testimonial
    function nextTestimonial() {
        if (testimonials.length > 0) {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }
    }

    // Previous testimonial
    function prevTestimonial() {
        if (testimonials.length > 0) {
            currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
            showTestimonial(currentTestimonial);
        }
    }

    // Event listeners for testimonials
    if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
    if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showTestimonial(index));
    });

    // Auto-rotate testimonials
    let testimonialInterval;
    const testimonialSection = document.querySelector('.testimonial-slider');
    
    function startTestimonialRotation() {
        if (testimonials.length > 1) {
            testimonialInterval = setInterval(nextTestimonial, 5000);
        }
    }
    
    // Start rotation
    startTestimonialRotation();
    
    // Pause auto-rotation on hover
    if (testimonialSection) {
        testimonialSection.addEventListener('mouseenter', () => {
            clearInterval(testimonialInterval);
        });

        testimonialSection.addEventListener('mouseleave', () => {
            startTestimonialRotation();
        });
    }

    // Helper function to load event data into the form
    function loadEventIntoForm(event) {
        if (!event) return;
        
        try {
            // Set form values from the event
            document.getElementById('eventTitle').value = event.title || '';
            
            // Format dates for datetime-local input (YYYY-MM-DDTHH:MM)
            const formatDate = (date) => {
                if (!date) return '';
                const d = new Date(date);
                return d.toISOString().slice(0, 16);
            };
            
            document.getElementById('eventStart').value = formatDate(event.start);
            document.getElementById('eventEnd').value = formatDate(event.end);
            
            // Handle extended properties safely
            const extProps = event.extendedProps || {};
            document.getElementById('eventDescription').value = extProps.description || '';
            document.getElementById('eventType').value = extProps.type || 'meeting';
            document.getElementById('eventLocation').value = extProps.location || '';
            
            // Update flatpickr instances if they exist
            if (typeof flatpickr !== 'undefined') {
                const startInput = document.getElementById('eventStart');
                const endInput = document.getElementById('eventEnd');
                
                if (startInput && startInput._flatpickr) {
                    startInput._flatpickr.setDate(event.start || null);
                }
                if (endInput && endInput._flatpickr) {
                    endInput._flatpickr.setDate(event.end || null);
                }
            }
        } catch (error) {
            console.error('Error loading event into form:', error);
        }
    }
    
    // Helper function to reset the event form
    function resetEventForm() {
        const form = document.getElementById('eventForm');
        if (form) form.reset();
        
        // Hide delete button and reset form title
        document.getElementById('deleteEvent').classList.add('hidden');
        const formTitle = document.querySelector('.event-form-container h3');
        if (formTitle) formTitle.textContent = 'Schedule an Event';
        
        // Clear current event reference
        currentEvent = null;
    }
    
    // Handle event form submission
    const eventForm = document.getElementById('eventForm');
    if (eventForm) {
        // Initialize flatpickr for datetime pickers if not already initialized
        if (typeof flatpickr !== 'undefined') {
            flatpickr(".datetime-picker", {
                enableTime: true,
                dateFormat: "Y-m-d H:i",
                time_24hr: true
            });
        }

        // Handle form submission (create/update event)
        eventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const title = document.getElementById('eventTitle').value.trim();
            const start = document.getElementById('eventStart').value;
            const end = document.getElementById('eventEnd').value;
            const description = document.getElementById('eventDescription').value.trim();
            const eventType = document.getElementById('eventType').value;
            const location = document.getElementById('eventLocation').value.trim();
            
            // Validate required fields
            if (!title) {
                alert('Please enter an event title');
                document.getElementById('eventTitle').focus();
                return;
            }
            
            if (!start) {
                alert('Please select a start date and time');
                document.getElementById('eventStart').focus();
                return;
            }
            
            if (!end) {
                alert('Please select an end date and time');
                document.getElementById('eventEnd').focus();
                return;
            }
            
            // Create/update event object
            const eventData = {
                title: title,
                start: new Date(start),
                end: new Date(end),
                extendedProps: {
                    description: description,
                    type: eventType,
                    location: location
                },
                backgroundColor: getEventColor(eventType),
                borderColor: getEventColor(eventType),
                textColor: '#ffffff',
                allDay: false
            };
            
            try {
                if (calendar) {
                    // If editing an existing event
                    if (currentEvent) {
                        // Update the existing event
                        currentEvent.setProp('title', eventData.title);
                        currentEvent.setDates(eventData.start, eventData.end);
                        currentEvent.setExtendedProp('description', eventData.extendedProps.description);
                        currentEvent.setExtendedProp('type', eventData.extendedProps.type);
                        currentEvent.setExtendedProp('location', eventData.extendedProps.location);
                        currentEvent.setProp('backgroundColor', eventData.backgroundColor);
                        currentEvent.setProp('borderColor', eventData.borderColor);
                        
                        // Save all events to localStorage
                        saveEventsToStorage(calendar.getEvents());
                        alert('Event updated successfully!');
                    } 
                    // If creating a new event
                    else {
                        const newEvent = calendar.addEvent(eventData);
                        // Save all events to localStorage
                        saveEventsToStorage(calendar.getEvents());
                        alert('Event created successfully!');
                    }
                    
                    // Reset the form and refresh the calendar
                    resetEventForm();
                    calendar.refetchEvents();
                    
                    // Switch to the calendar view
                    const calendarTab = document.querySelector('[data-tab="calendar-tab"]');
                    if (calendarTab) calendarTab.click();
                }
            } catch (error) {
                console.error('Error saving event:', error);
                alert('An error occurred while saving the event. Please try again.');
            }
        });
        
        // Handle clear form button
        const clearFormBtn = document.getElementById('clearForm');
        if (clearFormBtn) {
            clearFormBtn.addEventListener('click', resetEventForm);
        }
        
        // Handle delete event button
        const deleteEventBtn = document.getElementById('deleteEvent');
        if (deleteEventBtn) {
            deleteEventBtn.addEventListener('click', function() {
                if (currentEvent && confirm('Are you sure you want to delete this event?')) {
                    try {
                        // Remove the event from the calendar
                        currentEvent.remove();
                        
                        // Save all events to localStorage
                        saveEventsToStorage(calendar.getEvents());
                        
                        // Reset the form
                        resetEventForm();
                        
                        // Refresh the calendar view
                        if (calendar) {
                            calendar.refetchEvents();
                        }
                        
                        // Show success message
                        alert('Event deleted successfully!');
                    } catch (error) {
                        console.error('Error deleting event:', error);
                        alert('An error occurred while deleting the event. Please try again.');
                    }
                }
            });
        }
    }
    
    // Helper function to get color based on event type
    function getEventColor(type) {
        const colors = {
            'meeting': '#3498db',
            'birthday': '#e74c3c',
            'wedding': '#9b59b6',
            'corporate': '#2ecc71',
            'other': '#f39c12'
        };
        return colors[type] || '#3498db';
    }

    // Form submission
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would typically send the data to a server
            console.log('Feedback submitted:', formObject);
            
            // Show success message
            alert('Thank you for your feedback! We appreciate your time.');
            this.reset();
            successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you for your feedback! We appreciate your time.';
            
            // Insert success message before the form
            feedbackForm.parentNode.insertBefore(successMessage, feedbackForm);
            
            // Reset form
            feedbackForm.reset();
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.style.transition = 'opacity 0.5s ease';
                successMessage.style.opacity = '0';
                setTimeout(() => {
                    successMessage.remove();
                }, 500);
            }, 5000);
        });
    }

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
            if (window.innerWidth <= 992) { // Only for mobile view
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // Handle image loading errors
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() {
            if (this.classList.contains('testimonial-author')) {
                this.src = 'https://via.placeholder.com/50x50?text=User';
            } else {
                this.src = 'https://via.placeholder.com/150x60?text=Company+Logo';
            }
        };
    });
});
