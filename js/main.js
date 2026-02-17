const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  //buka menu
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("hidden");
  });

  //tutup menu
  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });