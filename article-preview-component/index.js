var animation;
var menuAnimation;

document.addEventListener("click", (event) => {
  if (window.matchMedia("(min-width: 768px)").matches) {
    const menu = document.querySelector(".share-menu");

    if (event.target.closest(".share-btn")) {
      menu.classList.toggle("share-menu-open");
    } else if (!event.target.closest(".share-menu")) {
      menu.classList.remove("share-menu-open");
    }

    return;
  }

  if (window.screen.width <= 375) {
    if (event.target.closest(".share-btn")) {
      const footer = document.querySelector(".article-card-footer");
      const button = document.querySelector(".share-btn-wrapper");

      button.classList.add("share-btn-active");
      playScale(footer, button, true);
    } else {
      if (!event.target.closest(".article-card-footer")) {
        const footer = document.querySelector(".article-card-footer");
        const button = document.querySelector(".share-btn-wrapper");

        playScale(footer, button, false);
      }
    }
  }
});

function playScale(footer, button, opening) {
  const scales = getScales(footer, button, opening);

  const footerRect = footer.getBoundingClientRect();
  const buttonRect = button.getBoundingClientRect();
  const x = buttonRect.left - footerRect.left + buttonRect.width / 2;
  const y = buttonRect.top - footerRect.top + buttonRect.height / 2;
  const currentRadius = (buttonRect.width / 2) * scales.currentScale;
  const nextRadius = (buttonRect.width / 2) * scales.nextScale;

  const layer = button.querySelector(".share-layer");
  const newAnimation = layer.animate([{ transform: `scale(${scales.currentScale})` }, { transform: `scale(${scales.nextScale})` }], {
    duration: 300,
    fill: "forwards",
  });

  const shareMenu = footer.querySelector(".share-menu");
  const newMenuAnimation = shareMenu.animate(
    [{ clipPath: `circle(${currentRadius}px at ${x}px ${y}px)` }, { clipPath: `circle(${nextRadius}px at ${x}px ${y}px)` }],
    { duration: 300, fill: "forwards" },
  );

  if (opening) {
    newAnimation.addEventListener("finish", () => {
      if (animation !== newAnimation) return;
      footer.classList.add("article-card-footer-active");
    });
  } else {
    footer.classList.remove("article-card-footer-active");
  }

  if (animation) {
    animation.cancel();
  }
  if (menuAnimation) {
    menuAnimation.cancel();
  }

  animation = newAnimation;
  menuAnimation = newMenuAnimation;
}

function getScales(footer, button, opening) {
  const footerRect = footer.getBoundingClientRect();
  const buttonRect = button.getBoundingClientRect();

  const centerX = buttonRect.left + buttonRect.width / 2;
  const centerY = buttonRect.top + buttonRect.height / 2;
  const radius = Math.hypot(centerX - footerRect.left, centerY - footerRect.top);
  const maxScale = (radius * 2) / buttonRect.width;

  let currentScale = 1;

  if (animation && animation.playState === "running") {
    const layer = button.querySelector(".share-layer");
    const transform = getComputedStyle(layer).transform;
    currentScale = new DOMMatrix(transform).a;
  } else if (footer.classList.contains("article-card-footer-active")) {
    currentScale = maxScale;
  }

  return {
    currentScale,
    nextScale: opening ? maxScale : 1,
  };
}
