const home = document.querySelector(".home");
const page = document.querySelector(".page");
const circle1 = document.querySelector("#circle1");
const circle2 = document.querySelector("#circle2");
const circle3 = document.querySelector("#circle3");
const section4Box1 = document.querySelector(".section-four-box1");
const section4Box3 = document.querySelector(".section-four-box3");
const arrowLeft = document.querySelector(".fa-arrow-left");
const arrowRight = document.querySelector(".fa-arrow-right");
const track = document.querySelector(".carousel-track");
const projectArrowLeft = document.querySelector(".project-arrow-left");
const projectArrowRight = document.querySelector(".project-arrow-right");
const dotsContainer = document.querySelector(".carousel-dots");
const items = document.querySelectorAll(".carousel-item");
const totalItems = items.length;

home.addEventListener("mouseover", () => {
  document.querySelector(".home-drop").style.opacity = "1";
  document.querySelector(".home-drop").style.visibility = "visible";
  document.querySelector(".home-drop").style.transform = "translateY(0)";
});
page.addEventListener("mouseover", () => {
  document.querySelector(".page-drop").style.opacity = "1";
  document.querySelector(".page-drop").style.visibility = "visible";
  document.querySelector(".page-drop").style.transform = "translateY(0)";
});
home.addEventListener("mouseout", () => {
  document.querySelector(".home-drop").style.opacity = "0";
  document.querySelector(".home-drop").style.visibility = "hidden";
  document.querySelector(".home-drop").style.transform = "translateY(-10px)";
});
page.addEventListener("mouseout", () => {
  document.querySelector(".page-drop").style.opacity = "0";
  document.querySelector(".page-drop").style.visibility = "hidden";
  document.querySelector(".page-drop").style.transform = "translateY(-10px)";
});
circle1.addEventListener("click", () => {
  document.querySelector(".section-one-right").style.backgroundImage =
    "url(pic3.png)";
  circle1.style.backgroundColor = "rgb(91, 196, 91)";
  circle1.style.color = "white";
  circle2.style.backgroundColor = "transparent";
  circle2.style.color = "rgb(91, 196, 91)";
  circle3.style.backgroundColor = "transparent";
  circle3.style.color = "rgb(91, 196, 91)";
});
circle2.addEventListener("click", () => {
  document.querySelector(".section-one-right").style.backgroundImage =
    "url(pic2.png)";
  circle2.style.backgroundColor = "rgb(91, 196, 91)";
  circle2.style.color = "white";
  circle3.style.backgroundColor = "transparent";
  circle3.style.color = "rgb(91, 196, 91)";
  circle1.style.backgroundColor = "transparent";
  circle1.style.color = "rgb(91, 196, 91)";
});
circle3.addEventListener("click", () => {
  document.querySelector(".section-one-right").style.backgroundImage =
    "url(pic1.png)";
  circle3.style.backgroundColor = "rgb(91, 196, 91)";
  circle3.style.color = "white";
  circle2.style.backgroundColor = "transparent";
  circle2.style.color = "rgb(91, 196, 91)";
  circle1.style.backgroundColor = "transparent";
  circle1.style.color = "rgb(91, 196, 91)";
});
section4Box1.addEventListener("mouseover", () => {
  section4Box1.style.color = "white";
  document.querySelector("#structure").style.color = "white";
});
section4Box1.addEventListener("mouseout", () => {
  document.querySelector("#structure").style.color = "rgb(91, 196, 91)";
});
section4Box3.addEventListener("mouseover", () => {
  section4Box3.style.color = "white";
  document.querySelector("#functionality").style.color = "white";
});
section4Box3.addEventListener("mouseout", () => {
  document.querySelector("#functionality").style.color = "rgb(91, 196, 91)";
});
arrowRight.addEventListener("click", () => {
  document.querySelector(".msg-arrow").classList.remove("hide");
  document.querySelector(".msg-default").classList.add("hide");
});
arrowLeft.addEventListener("click", () => {
  document.querySelector(".msg-arrow").classList.add("hide");
  document.querySelector(".msg-default").classList.remove("hide");
});
let currentIndex = 0;
let autoPlayInterval;
let itemsToShow;
let totalPages;
let dots;

function calculateItemsToShow() {
  if (window.innerWidth >= 900) return 3;
  if (window.innerWidth >= 600) return 5;
  return 1;
}

function setupDots() {
  dotsContainer.innerHTML = "";
  totalPages = Math.ceil(totalItems / 4);
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (i === currentIndex) dot.classList.add("active");
    dotsContainer.appendChild(dot);
    dot.addEventListener("click", () => {
      currentIndex = i;
      updateCarousel();
      resetAutoplay();
    });
  }
  dots = document.querySelectorAll(".dot");
}

function updateCarousel() {
  const offset = -(currentIndex * 100);
  track.style.transform = `translateX(${offset}%)`;

  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentIndex);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % totalPages;
  updateCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + totalPages) % totalPages;
  updateCarousel();
}

projectArrowRight.addEventListener("click", () => {
  nextSlide();
  resetAutoplay();
});

projectArrowLeft.addEventListener("click", () => {
  prevSlide();
  resetAutoplay();
});

function startAutoplay() {
  autoPlayInterval = setInterval(nextSlide, 3000);
}

function resetAutoplay() {
  clearInterval(autoPlayInterval);
  startAutoplay();
}

function initCarousel() {
  itemsToShow = calculateItemsToShow();
  setupDots();
  updateCarousel();
  resetAutoplay();
}

window.addEventListener("resize", initCarousel);
initCarousel();

(function () {
  const scrollSpeed = 35; // how much to move per wheel tick
  const scrollEase = 0.1; // closer to 1 = smoother
  let currentScroll = window.scrollY;
  let targetScroll = window.scrollY;
  let isScrolling = false;

  const backToTop = document.getElementById("backToTop");

  // Core smooth scroll engine
  function updateScroll() {
    if (!isScrolling) return;
    currentScroll += (targetScroll - currentScroll) * scrollEase;
    window.scrollTo(0, currentScroll);

    if (Math.abs(targetScroll - currentScroll) > 0.5) {
      requestAnimationFrame(updateScroll);
    } else {
      isScrolling = false;
    }
  }

  // Wheel & trackpad scroll
  window.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      targetScroll += e.deltaY > 0 ? scrollSpeed : -scrollSpeed;
      targetScroll = Math.max(
        0,
        Math.min(targetScroll, document.body.scrollHeight - window.innerHeight)
      );
      if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(updateScroll);
      }
    },
    {passive: false}
  );

  // Arrow keys, PageUp, PageDown, Space
  window.addEventListener("keydown", (e) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(e.key)) {
      e.preventDefault();
      if (e.key === "ArrowDown" || e.key === " ")
        targetScroll += scrollSpeed * 10;
      if (e.key === "ArrowUp") targetScroll -= scrollSpeed * 10;
      if (e.key === "PageDown") targetScroll += window.innerHeight * 0.9;
      if (e.key === "PageUp") targetScroll -= window.innerHeight * 0.9;

      targetScroll = Math.max(
        0,
        Math.min(targetScroll, document.body.scrollHeight - window.innerHeight)
      );
      if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(updateScroll);
      }
    }
  });

  // Show / hide Back-to-Top button
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.style.display = "flex";
    } else {
      backToTop.style.display = "none";
    }
  });

  // Back-to-Top click (uses same engine)
  backToTop.addEventListener("click", () => {
    targetScroll = 0; // animate to top
    if (!isScrolling) {
      isScrolling = true;
      requestAnimationFrame(updateScroll);
    }
  });
  function scrollToTarget(y) {
    targetScroll = y;
    targetScroll = Math.max(
      0,
      Math.min(targetScroll, document.body.scrollHeight - window.innerHeight)
    );
    if (!isScrolling) {
      isScrolling = true;
      requestAnimationFrame(updateScroll);
    }
  }

  // ✅ Navbar click scroll
  document.querySelector(".home").addEventListener("click", () => {
    scrollToTarget(document.getElementById("home").offsetTop);
  });
  document.querySelector(".about").addEventListener("click", () => {
    scrollToTarget(document.getElementById("about").offsetTop);
  });
  document.querySelector(".service").addEventListener("click", () => {
    scrollToTarget(document.getElementById("skills").offsetTop);
  });
  document.querySelector(".portfolio").addEventListener("click", () => {
    scrollToTarget(document.getElementById("services").offsetTop);
  });
  document.querySelector(".page").addEventListener("click", () => {
    scrollToTarget(document.getElementById("projects").offsetTop);
  });
  document.querySelector(".contact-btn").addEventListener("click", () => {
    scrollToTarget(document.getElementById("contact").offsetTop);
  });
  // Highlight nav item on scroll
  const sections = {
    home: document.getElementById("home"),
    about: document.getElementById("about"),
    skills: document.getElementById("skills"),
    services: document.getElementById("services"),
    projects: document.getElementById("projects"),
  };

  const navItems = {
    home: document.querySelector(".home"),
    about: document.querySelector(".about"),
    skills: document.querySelector(".service"),
    services: document.querySelector(".portfolio"),
    projects: document.querySelector(".page"),
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Remove active from all
          Object.values(navItems).forEach((el) =>
            el.classList.remove("active")
          );
          // Add to the current section
          const id = entry.target.id;
          navItems[id].classList.add("active");
        }
      });
    },
    {
      threshold: 0.6, // 60% of section visible = active
    }
  );

  // Observe each section
  Object.values(sections).forEach((section) => observer.observe(section));
})();
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".animate");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          // Uncomment if you want animation only once
          // observer.unobserve(entry.target);
        }
      });
    },
    {threshold: 0.2} // Trigger when 20% of the section is visible
  );

  elements.forEach((el) => observer.observe(el));
});
// Allow spaces inside form inputs & textareas
document.querySelectorAll("input, textarea").forEach((el) => {
  el.addEventListener("keydown", function (e) {
    if (e.key === " ") {
      e.stopPropagation(); // prevent other scripts from blocking space
    }
  });
});
