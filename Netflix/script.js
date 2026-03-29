// Toggle between light and dark mode
document.getElementById('toggle-mode').addEventListener('click', function() {
  document.body.classList.toggle('light-mode');
  // Optional: Save preference to localStorage
  const isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Load saved theme on page load
window.addEventListener('load', function() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
  }
});