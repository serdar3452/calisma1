document.addEventListener('DOMContentLoaded', () => {

    // Accordion functionality
    const accordionToggles = document.querySelectorAll('.module-card');
    accordionToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            const icon = toggle.querySelector('.text-2xl');

            // Toggle active class on the content
            content.classList.toggle('active');

            // Change icon text
            if (content.classList.contains('active')) {
                icon.textContent = '−';
            } else {
                icon.textContent = '+';
            }
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form submission handler
    const applicationForm = document.querySelector('#basvuru form');
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // In a real application, you would gather form data and send it to a server.
            // Example:
            // const formData = new FormData(this);
            // fetch('/api/apply', {
            //     method: 'POST',
            //     body: formData
            // }).then(response => response.json())
            //   .then(data => console.log(data))
            //   .catch(error => console.error('Error:', error));

            alert('Başvurunuz alındı! 24 saat içinde size dönüş yapacağız. Teşekkürler!');

            // Optionally, you can reset the form after submission
            // this.reset();
        });
    }
});
