document.addEventListener('DOMContentLoaded', function() {
    // Gallery Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Initialize LightGallery
    const gallery = lightGallery(document.getElementById('gallery-container'), {
        selector: '.gallery-item',
        download: false,
        counter: false,
        getCaptionFromTitleOrAlt: true,
        plugins: [lgZoom, lgThumbnail, lgFullscreen],
        licenseKey: 'your_license_key',
        speed: 300,
        mode: 'lg-fade',
        cssEasing: 'cubic-bezier(0.25, 0, 0.25, 1)',
        hideBarsDelay: 2000,
        thumbnail: true,
        animateThumb: true,
        showThumbByDefault: false,
        thumbWidth: 80,
        thumbContHeight: 80,
        thumbMargin: 5
    });
    
    // Filter gallery items
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Show/hide gallery items based on filter
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
            
            // Refresh lightGallery after filtering
            setTimeout(() => {
                gallery.refresh();
            }, 350);
        });
    });
    
    // Load more functionality
    const loadMoreBtn = document.getElementById('loadMore');
    const hiddenItems = document.querySelectorAll('.gallery-item.hidden');
    let visibleItems = 6; // Number of items to show initially
    
    if (loadMoreBtn && hiddenItems.length > 0) {
        // Initially hide all items beyond the visible count
        const allItems = document.querySelectorAll('.gallery-item');
        allItems.forEach((item, index) => {
            if (index >= visibleItems) {
                item.style.display = 'none';
            }
        });
        
        loadMoreBtn.addEventListener('click', () => {
            // Show next set of items
            const hiddenItems = document.querySelectorAll('.gallery-item[style*="display: none"]');
            const itemsToShow = Array.from(hiddenItems).slice(0, 6); // Show 6 more items
            
            itemsToShow.forEach((item, index) => {
                setTimeout(() => {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 50);
                }, index * 100);
            });
            
            // Hide load more button if no more items to show
            const remainingItems = document.querySelectorAll('.gallery-item[style*="display: none"]');
            if (remainingItems.length === 0) {
                loadMoreBtn.style.display = 'none';
            }
            
            // Refresh lightGallery after showing more items
            setTimeout(() => {
                gallery.refresh();
            }, (itemsToShow.length * 100) + 100);
        });
    }
    
    // Add animation on scroll
    const animateOnScroll = () => {
        const items = document.querySelectorAll('.gallery-item');
        
        items.forEach(item => {
            const itemPosition = item.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (itemPosition < screenPosition) {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initial animation
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Handle image loading errors
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.onerror = function() {
            this.src = 'placeholder.jpg';
            this.alt = 'Image not available';
        };
    });
    
    // Keyboard navigation for accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.querySelector('.lg-show')) {
            gallery.closeGallery();
        }
    });
});
