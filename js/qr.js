// ── THEME TOGGLE ──
const html      = document.documentElement;
const toggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = document.getElementById('themeIcon');

const savedTheme = localStorage.getItem('ewallet-theme') || 'light';
html.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

toggleBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('ewallet-theme', next);
});

// ── QR CODE GENERATION ──
// Replace this value with the actual user identifier / payment URL
const QR_DATA = 'ewallet://user/username';

const qrContainer = document.getElementById('qrcode');

const qr = new QRCode(qrContainer, {
  text:         QR_DATA,
  width:        160,
  height:       160,
  colorDark:    '#1a1a1a',
  colorLight:   '#ffffff',
  correctLevel: QRCode.CorrectLevel.H,
});

// ── DOWNLOAD QR ──
document.getElementById('downloadBtn').addEventListener('click', () => {
  // qrcodejs renders either a <canvas> or an <img>
  const canvas = qrContainer.querySelector('canvas');
  const img    = qrContainer.querySelector('img');

  if (canvas) {
    // Canvas path – most browsers
    const link    = document.createElement('a');
    link.download = 'ewallet-qr.png';
    link.href     = canvas.toDataURL('image/png');
    link.click();
  } else if (img) {
    // Fallback img path
    const link    = document.createElement('a');
    link.download = 'ewallet-qr.png';
    link.href     = img.src;
    link.click();
  }
});
