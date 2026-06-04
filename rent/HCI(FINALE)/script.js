// Auto-scroll testimonials (if used)
document.addEventListener("DOMContentLoaded", function () {
  const testimonialCarousel = document.getElementById('testimonialCarousel');
  if (testimonialCarousel) {
    let tScroll = 0;
    const tStep = 1;
    const tInterval = 25;

    function autoScrollTestimonials() {
      tScroll += tStep;
      if (tScroll >= testimonialCarousel.scrollWidth - testimonialCarousel.clientWidth) {
        testimonialCarousel.scrollTo({ left: 0, behavior: 'smooth' });
        tScroll = 0;
      } else {
        testimonialCarousel.scrollTo({ left: tScroll, behavior: 'smooth' });
      }
    }

    setInterval(autoScrollTestimonials, tInterval);
  }

  // 🔧 Set min date (disable today and past dates)
  const deliveryInput = document.getElementById('delivery-date');
  const returnInput = document.getElementById('return-date');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];
  if (deliveryInput) deliveryInput.setAttribute('min', minDate);
  if (returnInput) returnInput.setAttribute('min', minDate);
});

// Manual scroll carousel (if needed for another carousel)
function scrollCarousel(direction) {
  const carousel = document.getElementById('carousel'); // Make sure to add id="carousel" in HTML if using
  const scrollAmount = 300;
  if (carousel) {
    carousel.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
  }
}

// Calendar Functionality
function generateCalendar(container, month, year) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const calendarBody = container.querySelector('.calendar-body');
  const monthLabel = container.querySelector('.calendar-month');

  // Update month name
  monthLabel.textContent = `${monthNames[month]} ${year}`;

  // Clear existing days
  calendarBody.innerHTML = '';

  let row = document.createElement('tr');
  for (let i = 0; i < firstDay; i++) {
    row.appendChild(document.createElement('td'));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    if (row.children.length === 7) {
      calendarBody.appendChild(row);
      row = document.createElement('tr');
    }
    const cell = document.createElement('td');
    cell.textContent = day;
    row.appendChild(cell);
  }

  if (row.children.length > 0) {
    calendarBody.appendChild(row);
  }
}

// 🔧 Updated validation logic
function validateBooking() {
  const deliveryDate = document.getElementById('delivery-date').value;
  const deliveryTime = document.getElementById('delivery-time').value;
  const returnDate = document.getElementById('return-date').value;
  const returnTime = document.getElementById('return-time').value;

  if (!deliveryDate || !deliveryTime || !returnDate || !returnTime) {
    alert("Please fill out all the booking details before proceeding.");
    return;
  }

  const now = new Date();
  const deliveryDateTime = new Date(`${deliveryDate}T${deliveryTime}`);
  const returnDateTime = new Date(`${returnDate}T${returnTime}`);

  // 🔒 Prevent booking for today or any past datetime
  if (deliveryDateTime <= now) {
    alert("You cannot book for today or a past time.");
    return;
  }

  // 🔒 Prevent return before or same as delivery
  if (returnDateTime <= deliveryDateTime) {
    alert("Return date/time must be after the delivery date/time.");
    return;
  }

  // ✅ Redirect to book1.html
  document.getElementById('loading-screen').style.display = 'flex';
setTimeout(() => {
  window.location.href = "book1.html";
}, 1500); // 1.5 seconds delay
}

// Activate calendar for each car
document.querySelectorAll('.car-card').forEach(card => {
  // Each card tracks its own calendar
  let currentMonth = new Date().getMonth();
  let currentYear = new Date().getFullYear();

  const calendar = card.querySelector('.calendar');
  const monthLabel = calendar.querySelector('.calendar-month');
  const calendarBody = calendar.querySelector('.calendar-body');
  const prevBtn = calendar.querySelector('.prev-month');
  const nextBtn = calendar.querySelector('.next-month');

  function generateCalendar(month, year) {
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();

    monthLabel.textContent = `${monthNames[month]} ${year}`;
    calendarBody.innerHTML = '';
    let row = document.createElement('tr');

    for (let i = 0; i < firstDay; i++) {
      row.appendChild(document.createElement('td'));
    }

    for (let day = 1; day <= daysInMonth; day++) {
      if (row.children.length === 7) {
        calendarBody.appendChild(row);
        row = document.createElement('tr');
      }
      const cell = document.createElement('td');
      cell.textContent = day;
      row.appendChild(cell);
    }

    if (row.children.length > 0) {
      calendarBody.appendChild(row);
    }
  }

  generateCalendar(currentMonth, currentYear);

  card.querySelector('.toggle-calendar-btn').addEventListener('click', () => {
    calendar.classList.toggle('hidden');
  });

  prevBtn.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    generateCalendar(currentMonth, currentYear);
  });

  nextBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    generateCalendar(currentMonth, currentYear);
  });
});



// Handle 'None' checkbox logic
const noServiceCheckbox = document.getElementById("no-service");
const serviceCheckboxes = document.querySelectorAll("input[type='checkbox']:not(#no-service)");

noServiceCheckbox.addEventListener("change", function () {
  if (this.checked) {
    serviceCheckboxes.forEach(cb => cb.checked = false);
  }
});

serviceCheckboxes.forEach(cb => {
  cb.addEventListener("change", function () {
    if (this.checked) {
      noServiceCheckbox.checked = false;
    }
  });
});
