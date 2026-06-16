let progress: number = 0;
const speed: number = .3;

const logo = document.getElementById('scroll-logo');
const catLogo = document.getElementById('heymao-logo');
const enterLink = document.getElementById('enter-link');
let catRevealed = false;

function handleScroll(event: WheelEvent) {
  progress += event.deltaY * 0.05 * speed;
  progress = Math.max(0, Math.min(100, progress));
  updateLogoFill(progress);

  if (progress >= 100 && !catRevealed) {
    catRevealed = true;
    catLogo?.classList.add('visible');
    enterLink?.classList.add('visible');
  } else if (progress < 100 && catRevealed) {
    catRevealed = false;
    catLogo?.classList.remove('visible');
    enterLink?.classList.remove('visible');
  }
}

function updateLogoFill(percentage: number) {
  if (!logo) return;

  const positionY = 100 - percentage;
  logo.style.backgroundPosition = `0% ${positionY}%`;
}

window.addEventListener('wheel', handleScroll, { passive: true });