// LIT's own JavaScript, loaded after the theme's bundle (ES module).

// Gallery "Impressionen" on the home page (_includes/impressions.html):
// the buttons scroll by one image, wrapping around at the ends
document.querySelectorAll(".lit-gallery").forEach((gallery) => {
  const track = gallery.querySelector(".lit-gallery-track");
  const scroll = (direction) => {
    const width = track.clientWidth;
    const last = track.scrollWidth - width;
    let target = track.scrollLeft + direction * width;
    if (target > last + 1) target = 0;
    if (target < -1) target = last;
    track.scrollTo({ left: target });
  };
  gallery.querySelector(".lit-gallery-prev").addEventListener("click", () => scroll(-1));
  gallery.querySelector(".lit-gallery-next").addEventListener("click", () => scroll(1));
});
