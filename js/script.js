$(function(){
  $('.menu-toggle').on('click',function(){ $('.nav').toggleClass('open'); });
  $('.nav a').on('click',function(){ $('.nav').removeClass('open'); });

  // Reveal content cards and timeline items as they enter the viewport.
  $('.content-card, .project-card, .timeline-item, .intro-strip div').addClass('reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
  } else {
    document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible'));
  }
});