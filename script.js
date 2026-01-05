// Mobile Menu Logic
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Animate hamburger to X
    mobileMenu.classList.toggle('is-active');
});

// Close menu when clicking a link (mobile)
document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
    navLinks.classList.remove('active');
}));

// Menu Tab Switching
const tabBtns = document.querySelectorAll('.tab-btn');
const menuContents = document.querySelectorAll('.menu-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');

        // Reset all
        tabBtns.forEach(b => b.classList.remove('active'));
        menuContents.forEach(c => c.classList.remove('active'));

        // Activate selected
        btn.classList.add('active');
        document.getElementById(target).classList.add('active');
    });
});

// Reservation Form Submission
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    btn.innerText = "Processing...";
    
    setTimeout(() => {
        alert('Table successfully requested! We will email you the confirmation.');
        btn.innerText = "Confirm Booking";
        this.reset();
    }, 1500);
});