const matches = [
  {
    id: 1,
    teams: "Brazil vs Argentina",
    date: "June 15, 2026 | 8:00 PM",
    stadium: "MetLife Stadium",
    price: 89
  },
  {
    id: 2,
    teams: "France vs Spain",
    date: "June 16, 2026 | 5:00 PM",
    stadium: "SoFi Stadium",
    price: 95
  },
  {
    id: 3,
    teams: "England vs Germany",
    date: "June 18, 2026 | 9:00 PM",
    stadium: "AT&T Stadium",
    price: 110
  },
  {
    id: 4,
    teams: "Portugal vs Morocco",
    date: "June 20, 2026 | 7:30 PM",
    stadium: "Levi's Stadium",
    price: 75
  }
];

function renderMatches() {
  const container = document.getElementById('matches-grid');
  container.innerHTML = '';

  matches.forEach(match => {
    const card = document.createElement('div');
    card.className = 'match-card';
    card.innerHTML = `
      <h3>${match.teams}</h3>
      <p><strong>${match.date}</strong></p>
      <p>${match.stadium}</p>
      <p>From <strong>$${match.price}</strong></p>
      <button class="buy-btn" onclick="openBuyModal(${match.id})">Buy Discount Ticket</button>
    `;
    container.appendChild(card);
  });
}

// Modal handling
let currentMatch = null;

function openBuyModal(id) {
  currentMatch = matches.find(m => m.id === id);
  if (!currentMatch) return;

  document.getElementById('modal-match').textContent = currentMatch.teams;
  document.getElementById('modal-date').textContent = currentMatch.date;
  document.getElementById('total-price').textContent = currentMatch.price;

  document.getElementById('ticket-modal').style.display = 'flex';

  // Update total when quantity changes
  const qtyInput = document.getElementById('quantity');
  qtyInput.oninput = () => {
    document.getElementById('total-price').textContent = 
      (currentMatch.price * qtyInput.value).toFixed(0);
  };
}

function proceedToBuy() {
  const quantity = document.getElementById('quantity').value;
  const email = prompt("Enter your email to receive the ticket:");
  
  if (email) {
    alert(`✅ Order placed successfully!\n\nA confirmation and ticket will be sent to: ${email}\n\n(This is frontend demo - Backend coming next)`);
    document.getElementById('ticket-modal').style.display = 'none';
  }
}

// Close modal
document.querySelector('.close').onclick = () => {
  document.getElementById('ticket-modal').style.display = 'none';
};

function scrollToFixtures() {
  document.getElementById('fixtures').scrollIntoView({ behavior: 'smooth' });
}
// Go to Home + Hide modals
function goToHome() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  hideHowItWorks();
  hideContact();
}

// Show / Hide How it Works
function showHowItWorks() {
  document.getElementById('how-modal').style.display = 'flex';
}

function hideHowItWorks() {
  document.getElementById('how-modal').style.display = 'none';
}

// Show / Hide Contact
function showContact() {
  document.getElementById('contact-modal').style.display = 'flex';
}

function hideContact() {
  document.getElementById('contact-modal').style.display = 'none';
}

// Click on Hero Background also goes to home
document.querySelector('.hero').addEventListener('click', function(e) {
  // Only trigger if they click the background, not the text or button
  if (e.target.classList.contains('hero')) {
    goToHome();
  }
});

// Contact Form
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("✅ Thank you! We will reply within 24 hours.");
  hideContact();
  this.reset();
});
// Initialize
window.onload = renderMatches;
