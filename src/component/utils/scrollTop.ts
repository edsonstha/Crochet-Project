export function scrollToTop(duration:number) {
  const start = window.scrollY;
  const t0 = performance.now();

  const step = (now: number) => { //function
    const p = Math.min((now - t0) / duration, 1);
    const eased = 1 - (1 - p) ** 3;
    window.scrollTo(0, start * (1 - eased));
    if (p < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}