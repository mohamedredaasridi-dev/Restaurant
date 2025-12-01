// Function to control the slide-out mobile navigation
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    // Toggle navigation when burger icon is clicked
    burger.addEventListener('click', () => {
        // Toggle the 'nav-active' class to show/hide the nav menu
        nav.classList.toggle('nav-active');

        // Animate the navigation links into view
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                // Reset animation if it's already been applied
                link.style.animation = '';
            } else {
                // Apply the fade-in animation with a staggered delay
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Animate the burger icon into an 'X'
        burger.classList.toggle('toggle');
    });
};

// Function for smooth scrolling when clicking anchor links
const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Scroll to the targeted section smoothly
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // --- Auto-close mobile nav after clicking a link ---
            const nav = document.querySelector('.nav-links');
            const burger = document.querySelector('.burger');
            
            // Check if the mobile nav is active
            if (nav.classList.contains('nav-active')) {
                // Hide the nav menu
                nav.classList.remove('nav-active');
                
                // Remove the 'X' animation from the burger icon
                burger.classList.remove('toggle');
                
                // Reset the nav link animations
                nav.querySelectorAll('li').forEach(link => {
                    link.style.animation = '';
                });
            }
        });
    });
};


// --- Initialize all functions when the script loads ---
navSlide();
smoothScroll();