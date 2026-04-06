// ── THEME TOGGLE ──
const html       = document.documentElement;
const toggleBtn  = document.getElementById('themeToggleBtn');
const themeIcon  = document.getElementById('themeIcon');

const savedTheme = localStorage.getItem('ewallet-theme') || 'light';
html.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

toggleBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('ewallet-theme', next);
});

// ── LIVE SUMMARY UPDATE ──
const recipientInput  = document.getElementById('recipientInput');
const amountInput     = document.getElementById('amountInput');
const summaryRecipient = document.getElementById('summaryRecipient');
const summaryAmount    = document.getElementById('summaryAmount');

function updateSummary() {
  summaryRecipient.textContent = recipientInput.value.trim() || '';
  const val = amountInput.value;
  summaryAmount.textContent = val && Number(val) > 0 ? `Rs ${Number(val).toLocaleString()}` : '';
}

recipientInput.addEventListener('input', updateSummary);
amountInput.addEventListener('input', updateSummary);

// ── SEARCH BUTTON ──
document.getElementById('searchBtn').addEventListener('click', () => {
  const query = recipientInput.value.trim();
  if (!query) {
    recipientInput.focus();
    return;
  }
  // Replace with your actual recipient search / API call
  console.log('Searching for recipient:', query);
});

// ── DONE BUTTON ──
document.getElementById('doneBtn').addEventListener('click', () => {
  const recipient = recipientInput.value.trim();
  const amount    = amountInput.value;

  if (!recipient) {
    alert('Please enter a recipient username.');
    recipientInput.focus();
    return;
  }
  if (!amount || Number(amount) <= 0) {
    alert('Please enter a valid amount.');
    amountInput.focus();
    return;
  }

  // Replace with your actual transfer logic / API call
  alert(`Transferring Rs ${Number(amount).toLocaleString()} to ${recipient}...`);
});

// ── BALANCE TOGGLE ──
const toggleBalanceBtn     = document.getElementById('toggleBalance');
const summaryBalanceAmount = document.querySelector('.summary-balance-amount');
const realBalance          = 'NRP XXXX'; // replace with actual balance value
let   balanceVisible       = true;

toggleBalanceBtn.addEventListener('click', () => {
  balanceVisible = !balanceVisible;
  summaryBalanceAmount.textContent = balanceVisible ? realBalance : 'NRP ••••';
});
