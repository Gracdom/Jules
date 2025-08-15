document.addEventListener('DOMContentLoaded', function() {

    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent actual submission

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === '' || email === '' || message === '') {
                showFormMessage('Por favor, completa todos los campos.', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showFormMessage('Por favor, introduce un email válido.', 'error');
                return;
            }

            // If validation passes
            showFormMessage('¡Gracias por tu mensaje! Te contactaremos pronto.', 'success');
            contactForm.reset();
        });
    }

    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.className = 'form-message';
        }, 5000); // Hide message after 5 seconds
    }

    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    // --- Filterable Gallery ---
    const filterContainer = document.querySelector('#filter-buttons');
    const galleryCards = document.querySelectorAll('.gallery-placeholder .trip-card');

    if(filterContainer) {
        filterContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                // remove active class from old button
                filterContainer.querySelector('.active').classList.remove('active');
                // add active class to new button
                e.target.classList.add('active');

                const filterValue = e.target.getAttribute('data-filter');

                galleryCards.forEach(card => {
                    if (card.dataset.category === filterValue || filterValue === 'all') {
                        card.style.display = 'block'; // Use 'block' to show, will fall into flex layout
                    } else {
                        card.style.display = 'none'; // Hide cards that don't match
                    }
                });
            }
        });
    }

    // --- Interactive Map ---
    const mapElement = document.getElementById('map');
    if (mapElement) {
        // Coordinates for Madrid, Spain
        const lat = 40.416775;
        const lon = -3.703790;

        // Initialize map
        const map = L.map('map').setView([lat, lon], 13);

        // Add tile layer from OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Add a marker
        L.marker([lat, lon]).addTo(map)
            .bindPopup('Nuestras oficinas centrales.<br>¡Te esperamos!')
            .openPopup();
    }

});
