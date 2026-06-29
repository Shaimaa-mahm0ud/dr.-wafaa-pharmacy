 // Init Lucide icons (fallback — inline SVGs already used above)
    if (window.lucide) lucide.createIcons();

    // Intersection Observer — subtle entrance animations for below-fold sections
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.service-card, .contact-btn, .location-card').forEach(el => {
      // Only apply if the element hasn't already animated via CSS
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
      }
    });