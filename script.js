/* =============================================
   STREAMLINE — Interactions & Animations
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Navbar scroll effect ---------- */
  const navbar = document.querySelector('.navbar');

  const handleNavScroll = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ---------- Scroll Reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.problem-section, .tagline-section, .presenting-section, .form-section, .cta-section'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- Smooth scroll for nav links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Form Validation ---------- */
  const submitBtn = document.getElementById('submitBtn');
  const formCard = document.querySelector('.form-card');

  submitBtn.addEventListener('click', () => {
    const teamName = document.getElementById('teamName');
    const leaderName = document.getElementById('leaderName');
    const githubUrl = document.getElementById('githubUrl');

    const required = [teamName, leaderName];
    let valid = true;

    // Clear previous errors
    formCard.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));

    required.forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('input-error');
        valid = false;
      }
    });

    // Validate GitHub URL loosely
    if (githubUrl.value.trim() && !githubUrl.value.includes('github')) {
      githubUrl.classList.add('input-error');
      valid = false;
    }

    if (!valid) {
      formCard.classList.add('shake');
      setTimeout(() => formCard.classList.remove('shake'), 400);
      return;
    }

    // Success feedback
    submitBtn.textContent = 'Submitted ✓';
    submitBtn.style.borderColor = 'rgba(100, 255, 150, 0.4)';
    submitBtn.style.color = 'rgba(100, 255, 150, 0.9)';
    setTimeout(() => {
      submitBtn.textContent = 'Submit';
      submitBtn.style.borderColor = '';
      submitBtn.style.color = '';
    }, 2500);
  });

  /* ---------- GitHub arrow btn → open URL ---------- */
  document.querySelector('.github-arrow-btn').addEventListener('click', () => {
    const url = document.getElementById('githubUrl').value.trim();
    if (url) {
      window.open(url.startsWith('http') ? url : 'https://' + url, '_blank');
    }
  });

  /* ---------- GET STARTED / LOGIN button placeholders ---------- */
  document.querySelector('.btn-get-started').addEventListener('click', () => {
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelector('.btn-login-github').addEventListener('click', () => {
    // Placeholder: could redirect to GitHub OAuth
    alert('GitHub OAuth integration placeholder');
  });

  /* ---------- Hamburger toggle (mobile placeholder) ---------- */
  document.querySelector('.hamburger').addEventListener('click', () => {
    const navRight = document.querySelector('.nav-right');
    navRight.style.display = navRight.style.display === 'none' ? 'flex' : '';
  });

});
