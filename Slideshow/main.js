function makeSlideshow(selector) {
  const containers = document.querySelectorAll(selector);
  containers.forEach((container) => {
    const slidesWrap = container.querySelector(".slides");
    const slideElements = Array.from(slidesWrap.children);
    const total = slideElements.length;
    let prevBtn = container.querySelector(".prev");
    let nextBtn = container.querySelector(".next");
    let dotsContainer = container.querySelector(".dots");
    slideElements.forEach((slide) => {
      slide.style.flex = "0 0 100%";
    });
    for (let i = 0; i < total; i++) {
      const btn = document.createElement("button");
      if (i === 0) btn.classList.add("active");
      btn.setAttribute("data-index", i);
      dotsContainer.appendChild(btn);
      btn.addEventListener("click", () => {
        goTo(i);
        resetAuto();
      });
    }
    const dots = Array.from(dotsContainer.children);
    let current = 0;
    let timer = null;
    const INTERVAL = 5000;
    function update() {
      slidesWrap.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d) => d.classList.remove("active"));
      if (dots[current]) dots[current].classList.add("active");
    }
    function goTo(index) {
      current = index % total;
      update();
    }
    function next() {
      goTo(current + 1);
    }
    function prev() {
      goTo(current - 1);
    }
    nextBtn.addEventListener("click", () => {
      next();
      resetAuto();
    });
    prevBtn.addEventListener("click", () => {
      prev();
      resetAuto();
    });
    container.addEventListener("mouseenter", () => stopAuto());
    container.addEventListener("mouseleave", () => startAuto());
    function startAuto() {
      stopAuto();
      timer = setInterval(next, INTERVAL);
    }
    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }
    function resetAuto() {
      stopAuto();
      startAuto();
    }
    container.tabIndex = container.tabIndex || 0;
    container.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        prev();
        resetAuto();
      }
      if (e.key === "ArrowRight") {
        next();
        resetAuto();
      }
    });
    update();
    startAuto();
  });
}
makeSlideshow(".slider1");
