document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mobile Menu Toggle ---
    const navToggle = document.querySelector('.nav-toggle'); // Assuming a button with class 'nav-toggle'
    const navMenu = document.querySelector('.nav-menu');     // Assuming a navigation element with class 'nav-menu'

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active'); // Optional: Add active class to toggle button for styling changes
            document.body.classList.toggle('no-scroll'); // Prevent body scroll when menu is open
        });

        // Close menu if a nav link is clicked (useful for single-page apps or smooth scrolling)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }


    // --- 2. Simple Animations / Interactions ---

    // Fade-in on scroll effect for elements with a specific class (e.g., '.fade-in-element')
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of element visible
    };

    const fadeInOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-element').forEach(element => {
        fadeInOnScroll.observe(element);
    });


    // Simple carousel for featured dreams
    const featuredCarousel = document.querySelector('.featured-dreams-carousel');
    if (featuredCarousel) {
        const slides = featuredCarousel.querySelectorAll('.carousel-item');
        if (slides.length > 0) {
            let currentSlide = 0;

            const showSlide = (index) => {
                slides.forEach((slide, i) => {
                    slide.classList.remove('active');
                    if (i === index) {
                        slide.classList.add('active');
                    }
                });
            };

            const nextSlide = () => {
                currentSlide = (currentSlide + 1) % slides.length;
                showSlide(currentSlide);
            };

            const prevSlide = () => {
                currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                showSlide(currentSlide);
            };

            // Add navigation buttons (assuming they exist in HTML with classes 'carousel-prev' and 'carousel-next')
            const prevButton = document.querySelector('.carousel-prev');
            const nextButton = document.querySelector('.carousel-next');

            if (prevButton) prevButton.addEventListener('click', prevSlide);
            if (nextButton) nextButton.addEventListener('click', nextSlide);

            // Auto-advance
            setInterval(nextSlide, 7000); // Change slide every 7 seconds

            showSlide(currentSlide); // Initialize first slide
        }
    }


    // Interactive buttons (e.g., "Buy," "Trade," "Commission") feedback
    document.querySelectorAll('.btn-interactive').forEach(button => {
        button.addEventListener('click', (e) => {
            // Prevent default form submission if it's a submit button without further handling
            if (button.type === 'submit' && !button.closest('form')) {
                e.preventDefault();
            }

            // Simple visual feedback
            button.classList.add('clicked');
            setTimeout(() => {
                button.classList.remove('clicked');
            }, 300); // Remove class after a short delay

            // Further logic based on data-action attribute
            const action = button.dataset.action;
            const dreamId = button.dataset.dreamId; // For 'buy-dream' or 'trade-dream'

            switch (action) {
                case 'buy-dream':
                    console.log(`Buying dream ID: ${dreamId}`);
                    alert('Dream added to your cart! (Simulated)');
                    // In a real app, add to a cart state or send to backend
                    break;
                case 'trade-dream':
                    console.log(`Initiating trade for dream ID: ${dreamId}`);
                    alert('Trade request initiated! Our weavers will review your offer. (Simulated)');
                    // In a real app, open a trade request modal or send to backend
                    break;
                case 'commission-dream':
                    console.log('Navigating to commission form...');
                    const commissionSection = document.getElementById('commission-dream');
                    if (commissionSection) {
                        commissionSection.scrollIntoView({ behavior: 'smooth' });
                    }
                    break;
                case 'subscribe':
                    console.log('Subscribing to newsletter...');
                    alert('Thank you for subscribing! (Simulated)');
                    // In a real app, send email to a newsletter service
                    break;
                default:
                    console.log(`Interactive button clicked: ${action}`);
            }
        });
    });


    // --- 3. Form Handling ---

    // Utility function for basic form validation
    const validateForm = (form) => {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            // Clear previous error messages
            let existingErrorSpan = field.nextElementSibling;
            if (existingErrorSpan && existingErrorSpan.classList.contains('error-message')) {
                existingErrorSpan.remove();
            }
            field.classList.remove('is-invalid');

            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
                let errorSpan = document.createElement('span');
                errorSpan.classList.add('error-message');
                errorSpan.textContent = 'This field is required.';
                field.parentNode.insertBefore(errorSpan, field.nextSibling);
            } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
                field.classList.add('is-invalid');
                isValid = false;
                let errorSpan = document.createElement('span');
                errorSpan.classList.add('error-message');
                errorSpan.textContent = 'Please enter a valid email address.';
                field.parentNode.insertBefore(errorSpan, field.nextSibling);
            }
        });
        return isValid;
    };

    // Commission Dream Form
    const commissionForm = document.getElementById('commission-dream-form');
    if (commissionForm) {
        commissionForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent default form submission

            if (!validateForm(commissionForm)) {
                alert('Please fill in all required fields and correct errors.');
                return;
            }

            const formData = new FormData(commissionForm);
            const dreamData = Object.fromEntries(formData.entries());

            console.log('Commissioning dream:', dreamData);

            // Simulate API call
            try {
                // In a real application, you would send this data to a backend server:
                // const response = await fetch('/api/commission-dream', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(dreamData)
                // });
                // const result = await response.json(); // Process response from server

                // Simulate network delay and success
                await new Promise(resolve => setTimeout(resolve, 1500));

                alert('Your dream commission has been submitted! Our weavers will be in touch shortly. (Simulated)');
                commissionForm.reset(); // Clear the form
            } catch (error) {
                console.error('Error submitting dream commission:', error);
                alert('There was an error submitting your commission. Please try again. (Simulated Error)');
            }
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (!validateForm(contactForm)) {
                alert('Please fill in all required fields and correct errors.');
                return;
            }

            const formData = new FormData(contactForm);
            const messageData = Object.fromEntries(formData.entries());

            console.log('Contact message:', messageData);

            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1500));

                alert('Your message has been sent! We will get back to you shortly. (Simulated)');
                contactForm.reset();
            } catch (error) {
                console.error('Error sending contact message:', error);
                alert('There was an error sending your message. Please try again. (Simulated Error)');
            }
        });
    }


    // --- 4. Dream Marketplace Logic (Simplified) ---

    // Dummy dream data
    const dreams = [
        { id: 'd001', name: 'Flight of the Sky Whales', type: 'Lucid Adventure', emotion: 'Awe & Freedom', duration: '60 min', price: 150, image: 'https://via.placeholder.com/300x200/4a90e2/ffffff?text=Sky+Whales', description: 'Soar through cerulean skies alongside gentle sky whales. Experience ultimate freedom and wonder.' },
        { id: 'd002', name: 'Forest of Whispering Willows', type: 'Restorative Slumber', emotion: 'Calm & Peace', duration: '90 min', price: 100, image: 'https://via.placeholder.com/300x200/7ED321/ffffff?text=Whispering+Willows', description: 'A serene journey through an ancient forest, where willows whisper ancient secrets, bringing deep peace and rejuvenation.' },
        { id: 'd003', name: 'The Golden City Bazaar', type: 'Vivid Exploration', emotion: 'Curiosity & Excitement', duration: '120 min', price: 200, image: 'https://via.placeholder.com/300x200/F5A623/ffffff?text=Golden+City', description: 'Wander through a bustling, fantastical bazaar filled with shimmering stalls and exotic wonders beyond imagination.' },
        { id: 'd004', name: 'Star-Gazer\'s Retreat', type: 'Meditative Dream', emotion: 'Contemplation & Tranquility', duration: '45 min', price: 80, image: 'https://via.placeholder.com/300x200/9B59B6/ffffff?text=Star-Gazer', description: 'Float gently in an astral sea, witnessing nebulae bloom and constellations dance. Perfect for deep reflection.' },
        { id: 'd005', name: 'Hero\'s Quest: Dragon\'s Peak', type: 'Epic Adventure', emotion: 'Courage & Triumph', duration: '180 min', price: 250, image: 'https://via.placeholder.com/300x200/D0021B/ffffff?text=Dragon%27s+Peak', description: 'Embark on a heroic journey to conquer the legendary Dragon\'s Peak and claim your destiny.' },
        { id: 'd006', name: 'Underwater Labyrinth', type: 'Mystery & Discovery', emotion: 'Intrigue & Wonder', duration: '75 min', price: 170, image: 'https://via.placeholder.com/300x200/1abc9c/ffffff?text=Underwater+Labyrinth', description: 'Dive into a shimmering, ancient underwater labyrinth filled with bioluminescent creatures and hidden passages.' }
    ];

    const dreamGrid = document.querySelector('.dream-grid');
    const dreamSearchInput = document.getElementById('dream-search');
    const dreamFilterType = document.getElementById('dream-filter-type');
    const dreamFilterEmotion = document.getElementById('dream-filter-emotion');

    const renderDreams = (filteredDreams) => {
        if (!dreamGrid) return;

        dreamGrid.innerHTML = ''; // Clear existing dreams

        if (filteredDreams.length === 0) {
            dreamGrid.innerHTML = '<p class="no-results">No dreams found matching your criteria. Try adjusting your filters!</p>';
            return;
        }

        filteredDreams.forEach(dream => {
            const dreamCard = document.createElement('div');
            dreamCard.classList.add('dream-card', 'fade-in-element'); // Add fade-in class for animation
            dreamCard.dataset.id = dream.id; // Store dream ID for detail view

            dreamCard.innerHTML = `
                <img src="${dream.image || 'https://via.placeholder.com/300x200?text=Dream+Image'}" alt="${dream.name}" class="dream-card-image">
                <div class="dream-card-content">
                    <h3 class="dream-card-title">${dream.name}</h3>
                    <p class="dream-card-meta">${dream.type} | ${dream.duration}</p>
                    <p class="dream-card-description">${dream.description.substring(0, 100)}...</p>
                    <div class="dream-card-footer">
                        <span class="dream-card-price">$${dream.price}</span>
                        <button class="btn btn-primary btn-interactive" data-action="buy-dream" data-dream-id="${dream.id}">Purchase</button>
                        <button class="btn btn-secondary btn-interactive" data-action="trade-dream" data-dream-id="${dream.id}">Trade</button>
                    </div>
                </div>
            `;
            dreamGrid.appendChild(dreamCard);
        });

        // Re-observe newly added fade-in elements (important if items are dynamically loaded)
        document.querySelectorAll('.dream-grid .fade-in-element').forEach(element => {
            fadeInOnScroll.observe(element);
        });
    };

    const filterDreams = () => {
        const searchTerm = dreamSearchInput ? dreamSearchInput.value.toLowerCase() : '';
        const filterType = dreamFilterType ? dreamFilterType.value : '';
        const filterEmotion = dreamFilterEmotion ? dreamFilterEmotion.value : '';

        const filtered = dreams.filter(dream => {
            const matchesSearch = dream.name.toLowerCase().includes(searchTerm) ||
                                  dream.description.toLowerCase().includes(searchTerm) ||
                                  dream.type.toLowerCase().includes(searchTerm) ||
                                  dream.emotion.toLowerCase().includes(searchTerm); // Search emotions too

            const matchesType = filterType === '' || dream.type === filterType;

            // For emotions, check if the dream's emotion string contains the filter emotion
            const matchesEmotion = filterEmotion === '' || dream.emotion.toLowerCase().includes(filterEmotion.toLowerCase());

            return matchesSearch && matchesType && matchesEmotion;
        });
        renderDreams(filtered);
    };

    // Initial render and setup for dream marketplace
    if (dreamGrid) {
        // Populate filter options dynamically based on available dreams
        const uniqueTypes = [...new Set(dreams.map(d => d.type))].sort();
        const uniqueEmotions = [...new Set(dreams.flatMap(d => d.emotion.split(' & ').map(e => e.trim())))].sort();

        if (dreamFilterType) {
            uniqueTypes.forEach(type => {
                const option = document.createElement('option');
                option.value = type;
                option.textContent = type;
                dreamFilterType.appendChild(option);
            });
        }
        if (dreamFilterEmotion) {
            uniqueEmotions.forEach(emotion => {
                const option = document.createElement('option');
                option.value = emotion;
                option.textContent = emotion;
                dreamFilterEmotion.appendChild(option);
            });
        }

        renderDreams(dreams); // Initial render of all dreams

        // Add event listeners for filtering/searching
        if (dreamSearchInput) dreamSearchInput.addEventListener('input', filterDreams);
        if (dreamFilterType) dreamFilterType.addEventListener('change', filterDreams);
        if (dreamFilterEmotion) dreamFilterEmotion.addEventListener('change', filterDreams);

        // Handle clicking on a dream card for details (e.g., open a modal)
        dreamGrid.addEventListener('click', (e) => {
            const dreamCard = e.target.closest('.dream-card');
            // Ensure click isn't on an interactive button within the card
            if (dreamCard && !e.target.closest('.btn-interactive')) {
                const dreamId = dreamCard.dataset.id;
                const selectedDream = dreams.find(d => d.id === dreamId);
                if (selectedDream) {
                    // This is where you'd typically open a modal with full dream details
                    // For this example, we'll use a simple alert and console log
                    console.log('Viewing full dream details:', selectedDream);
                    alert(`Dream Details:\n\nTitle: ${selectedDream.name}\nType: ${selectedDream.type}\nEmotion: ${selectedDream.emotion}\nDuration: ${selectedDream.duration}\nPrice: $${selectedDream.price}\n\nDescription: ${selectedDream.description}`);
                }
            }
        });
    }


    // --- Additional common interactive elements ---

    // Dynamic year for footer copyright
    const copyrightYear = document.getElementById('current-year');
    if (copyrightYear) {
        copyrightYear.textContent = new Date().getFullYear();
    }

    // Smooth scrolling for anchor links (e.g., from navigation to sections)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Back to top button (assuming a button with id 'back-to-top')
    const backToTopButton = document.getElementById('back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) { // Show button after scrolling 400px
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

}); // End DOMContentLoaded
```