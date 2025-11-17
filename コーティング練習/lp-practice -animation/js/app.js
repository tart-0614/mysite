window.addEventListener("load", () => {
  // ローディング 2秒後フェードアウト
  const loading = document.getElementById("loading");
  setTimeout(() => {
    loading.style.opacity = "0";
    setTimeout(() => loading.style.display = "none", 1000);
  }, 2000);

  // skills画像フェードアップ
  const skillImages = document.querySelectorAll(".skills-list img");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.3 });
    skillImages.forEach(img => observer.observe(img));
  } else {
    skillImages.forEach(img => img.classList.add("visible"));
  }

  // ハンバーガーメニュー
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".header-nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      nav.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        nav.classList.remove("active");
      });
    });
  }

  // bubbly-bg アニメーション（透過バブル）
  bubbly({
    canvas: document.getElementById("bubbly-bg"),
    compose: "source-over",
    bubbles: {
      count: 80,
      radius: () => 5 + Math.random() * 12,
      fill: () => `hsla(${Math.random()*360}, 100%, 70%, 0.2)`,
      angle: () => Math.random() * Math.PI * 2,
      velocity: () => 0.5 + Math.random() * 2,
    },
    background: () => "#111",
  });
});
