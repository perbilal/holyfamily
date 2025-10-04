document.addEventListener("DOMContentLoaded", () => {
    const toggleButton = document.getElementById('darkToggle');
    const body = document.body;
  
    // Function to update icon
    function updateIcon() {
      toggleButton.innerHTML = body.classList.contains('dark-mode') ? '☀️ <span class="sr-only">Light Mode</span>' : '🌙 <span class="sr-only">Dark Mode</span>';

    }
  
    // Load mode from localStorage
    if (localStorage.getItem('dark-mode') === 'enabled') {
      body.classList.add('dark-mode');
    }
  
    updateIcon();
  
    toggleButton.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
  
      // Save mode
      if (body.classList.contains('dark-mode')) {
        localStorage.setItem('dark-mode', 'enabled');
      } else {
        localStorage.setItem('dark-mode', 'disabled');
      }
  
      updateIcon();
    });
  });
  // Back to Top Button
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (document.documentElement.scrollTop > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

  