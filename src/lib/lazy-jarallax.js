// Starts jarallax only once the section is near the viewport, so its code and layout reads stay off the page-load path.
// Returns a cleanup function.
export function lazyJarallax(el, options) {
  let jarallax = null;
  let cancelled = false;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      import("jarallax").then((mod) => {
        if (cancelled) return;
        jarallax = mod.jarallax;
        jarallax(el, options);
      });
    },
    { rootMargin: "400px 0px" },
  );
  observer.observe(el);
  return () => {
    cancelled = true;
    observer.disconnect();
    if (jarallax) jarallax(el, "destroy");
  };
}
