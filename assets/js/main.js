const bindMenuToggle = () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (!menuToggle || !nav) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open");
  });
};

const markActiveNavLink = () => {
  const currentPage = window.location.pathname.split("/").pop() || "tutorial.html";
  const links = document.querySelectorAll(".main-nav a");

  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
};

const loadSharedHeader = async () => {
  const mount = document.getElementById("siteHeaderMount");
  if (!mount) {
    bindMenuToggle();
    markActiveNavLink();
    return;
  }

  try {
    const response = await fetch("components/site-header.html", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    mount.innerHTML = await response.text();
    bindMenuToggle();
    markActiveNavLink();
  } catch (error) {
    mount.innerHTML = "";
  }
};

loadSharedHeader();
