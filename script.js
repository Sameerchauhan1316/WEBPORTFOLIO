// Mobile nav toggle with active state
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');

navToggle && navToggle.addEventListener('click', ()=>{
  nav.classList.toggle('mobile-active');
  navToggle.classList.toggle('active');
});

// Close mobile menu on outside click
document.addEventListener('click', (e)=>{
  const isNav = e.target.closest('.nav') || e.target.closest('.nav-toggle');
  if(!isNav && nav.classList.contains('mobile-active')){
    nav.classList.remove('mobile-active');
    navToggle.classList.remove('active');
  }
});

// Smooth scrolling for internal links and close mobile menu
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      const el = document.querySelector(href);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
        // Close mobile menu after navigation
        if(nav.classList.contains('mobile-active')){
          nav.classList.remove('mobile-active');
          navToggle.classList.remove('active');
        }
      }
    }
  });
});

// Simple form handler (client-side only)
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    // Small client-side validation
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();
    if (!name || !email || !message) {
      alert('Please fill all fields.');
      return;
    }

    // Recipient provided by the user request
    const to = 'sameer.s.chauhan2004@gmail.com';
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      'Message:',
      message,
      '',
      `Page: ${location.href}`
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));

    // Gmail compose URL (opens Gmail compose when user is signed in)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${subject}&body=${body}`;

    // Try opening Gmail compose in a new tab. If popup is blocked, fallback to mailto.
    const newWin = window.open(gmailUrl, '_blank');
    if (!newWin) {
      // Fallback to mailto: (will open user's default mail client)
      const mailto = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
      window.location.href = mailto;
    }
    // Note: we don't reset the form because the user will leave the page when redirected.
  });
}

// Set current year
const year = new Date().getFullYear();
document.getElementById('year').textContent = year;
