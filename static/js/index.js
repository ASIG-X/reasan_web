// REASAN Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scrolling for sidebar links
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Highlight active section in sidebar on scroll
  const sections = document.querySelectorAll('section[id]');
  
  function highlightActiveSection() {
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const correspondingLink = document.querySelector(`.sidebar-link[href="#${sectionId}"]`);
      
      if (correspondingLink) {
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          correspondingLink.classList.add('active');
        } else {
          correspondingLink.classList.remove('active');
        }
      }
    });
  }
  
  window.addEventListener('scroll', highlightActiveSection);
  highlightActiveSection();
});
