
function animateHeader() {
  const header = document.getElementById('animated-header');
  const text = header.textContent.trim();
  header.innerHTML = '';
  for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.textContent = text[i];
    header.appendChild(span);
  }
}
animateHeader();


function showPage(pageId) {
  const pages = ['welcome-page', 'login-page', 'movies-page', 'seats-page', 'payment-page', 'confirmation-page'];
  pages.forEach(id => {
    document.getElementById(id).classList.toggle('hidden', id !== pageId);
  });
}


showPage('welcome-page');


const userData = {
  movie: null,
  seats: [],
  showtime: null
};

// WELCOME PAGE -> LOGIN PAGE
document.getElementById('btn-get-started').addEventListener('click', () => {
  showPage('login-page');
});

// LOGIN PAGE
document.getElementById('login-form').addEventListener('submit', e => {
  e.preventDefault();
  const username = e.target.username.value.trim();
  const password = e.target.password.value.trim();
  if(username && password) {
    showPage('movies-page');
    loadMovies('today');
  } else {
    alert('Please enter username and password.');
  }
});

// MOVIES DATA
const moviesData = {
  today: [
    {title:'HARRY POTTER', poster:'image/movie3.jpg', showtimes:['7 AM','1 PM','7 PM','9 PM']},
    {title:'LEO', poster:'image/moive.jfif', showtimes:['8 AM','2 PM','6 PM','10 PM']},
    {title:'GOOD BAD UGLY', poster:'image/gbu.avif', showtimes:['7 AM','12 PM','5 PM','9 PM']},
    {title:'AMARAN', poster:'image/amaran.jpg', showtimes:['9 AM','3 PM','7 PM','11 PM']},
    {title:'COOLIE', poster:'image/moive2.jfif', showtimes:['6 AM','1 PM','4 PM','8 PM']},
    {title:'HARRY POTTER', poster:'image/movie3.jpg', showtimes:['7 AM','12 PM','6 PM','10 PM']},
    {title:'COOLIE', poster:'image/moive2.jfif', showtimes:['8 AM','1 PM','5 PM','9 PM']},
    {title:'HARRY POTTER', poster:'image/movie3.jpg', showtimes:['9 AM','2 PM','6 PM','11 PM']},
    {title:'JAILER', poster:'image/j.jpg', showtimes:['7 AM','1 PM','5 PM','9 PM']},
    {title:'LEO', poster:'image/moive.jfif', showtimes:['8 AM','3 PM','7 PM','10 PM']}
  ],
  tomorrow: [
    {title:'HARRY POTTER', poster:'image/movie3.jpg', showtimes:['7 AM','1 PM','7 PM','9 PM']},
    {title:'LEO', poster:'image/moive.jfif', showtimes:['8 AM','2 PM','6 PM','10 PM']},
    {title:'GOOD BAD UGLY', poster:'image/gbu.avif', showtimes:['7 AM','12 PM','5 PM','9 PM']},
    {title:'AMARAN', poster:'image/amaran.jpg', showtimes:['9 AM','3 PM','7 PM','11 PM']},
    {title:'COOLIE', poster:'image/moive2.jfif', showtimes:['6 AM','1 PM','4 PM','8 PM']},
    {title:'HARRY POTTER', poster:'image/movie3.jpg', showtimes:['7 AM','12 PM','6 PM','10 PM']},
    {title:'COOLIE', poster:'image/moive2.jfif', showtimes:['8 AM','1 PM','5 PM','9 PM']},
    {title:'HARRY POTTER', poster:'image/movie3.jpg', showtimes:['9 AM','2 PM','6 PM','11 PM']},
    {title:'JAILER', poster:'image/j.jpg', showtimes:['7 AM','1 PM','5 PM','9 PM']},
    {title:'LEO', poster:'image/moive.jfif', showtimes:['8 AM','3 PM','7 PM','10 PM']}
  ]
};

const moviesList = document.getElementById('movies-list');
const todayTab = document.getElementById('today-tab');
const tomorrowTab = document.getElementById('tomorrow-tab');

// movies list //
function loadMovies(day) {
  moviesList.innerHTML = '';
  const list = moviesData[day];
  list.forEach((movie, idx) => {
    const div = document.createElement('div');
    div.className = 'movie-card';
    div.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}" />
      <h3>${movie.title}</h3>
      <div class="showtimes">
        ${movie.showtimes.map(time =>
          `<button data-movie-index="${idx}" data-time="${time}" data-day="${day}">${time}</button>`
        ).join('')}
      </div>
    `;
    moviesList.appendChild(div);
  });

  //show time button//
  moviesList.querySelectorAll('.showtimes button').forEach(btn => {
    btn.addEventListener('click', () => {
      const movieIdx = btn.dataset.movieIndex;
      const time = btn.dataset.time;
      const day = btn.dataset.day;
      userData.movie = moviesData[day][movieIdx];
      userData.showtime = time;
      userData.seats = [];
      showPage('seats-page');
      generateSeats();
    });
  });
}


todayTab.addEventListener('click', () => {
  loadMovies('today');
  todayTab.classList.add('active-tab');
  tomorrowTab.classList.remove('active-tab');
});

tomorrowTab.addEventListener('click', () => {
  loadMovies('tomorrow');
  tomorrowTab.classList.add('active-tab');
  todayTab.classList.remove('active-tab');
});

// SEATS PAGE
const seatsContainer = document.getElementById('seats-container');
const sections = ['A', 'B', 'C', 'D', 'E'];
const seatsPerSection = 10;

function generateSeats(){
  seatsContainer.innerHTML = '';
  // rows
  sections.slice().reverse().forEach(section => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'row';
    for(let i=1; i<=seatsPerSection; i++) {
      const seatDiv = document.createElement('div');
      seatDiv.className = 'seat';
      seatDiv.textContent = i;
      seatDiv.dataset.seatId = section + i;
      seatDiv.addEventListener('click', () => {
        if(seatDiv.classList.contains('selected')) {
          seatDiv.classList.remove('selected');
          userData.seats = userData.seats.filter(s => s !== seatDiv.dataset.seatId);
        } else {
          seatDiv.classList.add('selected');
          userData.seats.push(seatDiv.dataset.seatId);
        }
        updateSeatTotal();
      });
      rowDiv.appendChild(seatDiv);
    }
    seatsContainer.appendChild(rowDiv);
  });
}

// Update total seats and amount
const ticketPrice = 500;
function updateSeatTotal(){
  const count = userData.seats.length;
  let total = count * ticketPrice;
  // Show total and count//
  let totalEl = document.getElementById('seat-total-info');
  if(!totalEl){
    totalEl = document.createElement('p');
    totalEl.id = 'seat-total-info';
    totalEl.style.marginTop = '15px';
    totalEl.style.fontWeight = '700';
    totalEl.style.fontSize = '1.2rem';
    document.querySelector('#seats-page').insertBefore(totalEl, seatsContainer.nextSibling);
  }
  totalEl.textContent = `Selected Seats: ${count} | Total: Rs.${total}`;
}

// Proceed to payment
document.getElementById('btn-proceed-payment').addEventListener('click', () => {
  if(userData.seats.length === 0){
    alert('Please select at least one seat.');
    return;
  }
  showPage('payment-page');
});

// Back to movies
document.getElementById('btn-back-movies').addEventListener('click', () => {
  showPage('movies-page');
});

// PAYMENT PAGE
const paymentForm = document.getElementById('payment-form');
paymentForm.addEventListener('submit', e => {
  e.preventDefault();
  const inputs = paymentForm.querySelectorAll('input');
  for(let input of inputs){
    if(input.value.trim() === ''){
      alert('Please fill all payment fields');
      return;
    }
  }
  alert('Payment successful! Booking confirmed.');
  showPage('confirmation-page');
});

// Back to seats
document.getElementById('btn-back-seats').addEventListener('click', () => {
  showPage('seats-page');
});

// Confirmation page "Book Again"
document.getElementById('btn-book-again').addEventListener('click', () => {
  userData.movie = null;
  userData.seats = [];
  userData.showtime = null;
  showPage('welcome-page');
});

// Logout from movies page (resets to welcome)
document.getElementById('btn-logout-movies').addEventListener('click', () => {
  userData.movie = null;
  userData.seats = [];
  userData.showtime = null;
  showPage('welcome-page');
});
