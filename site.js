
  // Custom cursor
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX - 5 + 'px';
    cursor.style.top = mouseY - 5 + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX - 18 + 'px';
    cursorRing.style.top = ringY - 18 + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Cursor scale on hover
  document.querySelectorAll('a, button, .card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      cursorRing.style.width = '60px';
      cursorRing.style.height = '60px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursorRing.style.width = '36px';
      cursorRing.style.height = '36px';
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 0.1 + 's';
    observer.observe(el);
  });

  // Parallax hero title on mouse
  const heroTitle = document.querySelector('.hero-title');
  document.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    if (heroTitle) {
      heroTitle.style.transform = `translate(${x * 0.5}px, ${y * 0.3}px)`;
    }
  });

  // Animated watch hands
  function updateWatch() {
    const now = new Date();
    const h = now.getHours() % 12;
    const m = now.getMinutes();
    const s = now.getSeconds();
    const hourDeg = (h * 30) + (m * 0.5);
    const minDeg = (m * 6) + (s * 0.1);
    document.querySelectorAll('.watch-hand-hour').forEach(el => {
      el.style.transform = `rotate(${hourDeg}deg)`;
    });
    document.querySelectorAll('.watch-hand-min').forEach(el => {
      el.style.transform = `rotate(${minDeg}deg)`;
    });
  }
  updateWatch();
  setInterval(updateWatch, 1000);
