let progress = 0;
const speed = .3;

const logo = document.getElementById('scroll-logo');

function handleScroll(event: WheelEvent) {
  progress += event.deltaY * 0.05 * speed;
  progress = Math.max(0, Math.min(100, progress));
  updateLogoFill(progress);
}

function updateLogoFill(percentage: number) {
  if (!logo) return;

  // 0% progress = 100% background-position (all white)
  // 100% de progreso = 0% background-position (all black)
  const positionY = 100 - percentage;
  
  logo.style.backgroundPosition = `0% ${positionY}%`;
}

window.addEventListener('wheel', handleScroll, { passive: true });