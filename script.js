document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bookingForm');
  const message = document.getElementById('formMessage');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const searchInput = document.getElementById('carSearch');
  const carCards = document.querySelectorAll('.car-card');
  const reservationForm = document.getElementById('reservationPageForm');
  const reservationMessage = document.getElementById('formMessage');
  const vehicleOptions = document.querySelectorAll('.vehicle-option');
  const vehicleSelect = document.querySelector('select[name="carType"]');
  const selectedVehicleName = document.getElementById('selectedVehicleName');
  const selectedVehiclePrice = document.getElementById('selectedVehiclePrice');

  if (form && message) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      message.textContent = '✅ Demande de réservation envoyée. Nous vous contacterons très bientôt.';
      message.style.display = 'block';
      form.reset();
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();

      carCards.forEach((card) => {
        const name = card.getAttribute('data-name') || '';
        card.style.display = name.includes(query) ? 'block' : 'none';
      });
    });
  }

  if (reservationForm && reservationMessage) {
    reservationForm.addEventListener('submit', (event) => {
      event.preventDefault();
      reservationMessage.textContent = '✅ Réservation enregistrée. Un conseiller vous contactera sous 15 minutes.';
      reservationMessage.style.display = 'block';
      reservationForm.reset();
    });
  }

  const updateSelectedVehicle = (option) => {
    vehicleOptions.forEach((item) => item.classList.remove('active'));
    option.classList.add('active');

    if (vehicleSelect) {
      vehicleSelect.value = option.dataset.value;
    }

    if (selectedVehicleName) {
      selectedVehicleName.textContent = option.dataset.value;
    }

    if (selectedVehiclePrice) {
      selectedVehiclePrice.textContent = option.dataset.price || '';
    }
  };

  vehicleOptions.forEach((option) => {
    option.addEventListener('click', () => updateSelectedVehicle(option));
  });

  if (vehicleOptions.length > 0) {
    updateSelectedVehicle(vehicleOptions[0]);
  }
});
