/** Keep the image's reserved geometry and original alternative text on failure. */
export const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (img.dataset.fallback === "true") return;
  img.dataset.fallback = "true";
  img.removeAttribute("srcset");
  img.style.background = "hsl(var(--secondary))";
  img.style.color = "hsl(var(--deep))";
};
