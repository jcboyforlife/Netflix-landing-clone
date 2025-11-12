// Wait for DOM ready
document.addEventListener('DOMContentLoaded', function(){
// Set current year in footer
var yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();


// Mobile menu toggle logic
var mobileBtn = document.getElementById('mobileMenuBtn');
var mobileNav = document.getElementById('mobileNav');


if(mobileBtn && mobileNav){
mobileBtn.addEventListener('click', function(){
var isHidden = mobileNav.getAttribute('aria-hidden') === 'true';
// Toggle aria attribute for a11y
mobileNav.setAttribute('aria-hidden', String(!isHidden));
// Toggle display via class
mobileNav.style.display = isHidden ? 'flex' : 'none';
// Change button text to indicate state (optional)
mobileBtn.textContent = isHidden ? '✕' : '☰';
});
}

// Simple CTA form behavior (non-backend) — prevents full reload, shows a quick confirmation
var ctaForm = document.getElementById('ctaForm');
if(ctaForm){
ctaForm.addEventListener('submit', function(e){
e.preventDefault(); // stop actual form submit (no backend configured)
// Grab value and show a friendly message
var email = ctaForm.querySelector('input[type="email"]').value;
// Basic validation
if(!email || !email.includes('@')){
alert('Please enter a valid email address');
return;
}
// Simulate success — you can replace with real API call
alert('Thanks! We will email ' + email + ' with next steps (demo only).');
ctaForm.reset();
});
}
});


