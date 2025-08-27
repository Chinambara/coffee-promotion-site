// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Simulate product purchases (replace with real e-commerce logic)
document.querySelectorAll('.product button').forEach(button => {
    button.addEventListener('click', () => {
        alert('Product added to cart! (This is a demo. Integrate a backend for real purchases.)');
    });
});

// Contact form handling
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon. (This is a demo. Add server-side handling for real submissions.)');
    this.reset();
});