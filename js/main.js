var typed= new Typed(".text", {
    strings:["Web Developer" , "Coder"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});

window.addEventListener("scroll", function(){
    const header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 0);
})

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#about");
    const icons = aboutSection.querySelectorAll(".links a");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#about");
    const icons = aboutSection.querySelectorAll(".section-title-01");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#skills");
    const icons = aboutSection.querySelectorAll(".section-title-01");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#about");
    const icons = aboutSection.querySelectorAll(".about-img img");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#about");
    const icons = aboutSection.querySelectorAll(".about-info .description");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#skills");
    const icons = aboutSection.querySelectorAll(".skills-description");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#skills");
    const icons = aboutSection.querySelectorAll(".skills-info h4");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#skills");
    const icons = aboutSection.querySelectorAll(".edu-list .item");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#skills");
    const icons = aboutSection.querySelectorAll(".bars .bar");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#projects");
    const icons = aboutSection.querySelectorAll(".section-title-01");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#projects");
    const icons = aboutSection.querySelectorAll(".projects-list .image-card-container");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#contact");
    const icons = aboutSection.querySelectorAll(".section-title-01");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset animation
                icons.forEach(icon => {
                    icon.classList.remove("animate");
                    void icon.offsetWidth; // force reflow to restart animation
                    icon.classList.add("animate");
                });
            }
        });
    }, { threshold: 0.2 }); // 30% section visible hone par trigger

    observer.observe(aboutSection);
});

var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    const scrollTopBtn = document.querySelector(".scrollToTop-btn");

    window.addEventListener("scroll", function(){
        scrollTopBtn.classList.toggle("active", window.scrollY > 500);
    });

    scrollTopBtn.addEventListener("click", () => {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    });

    window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const scrollY = window.pageYOffset;

    // Remove active from all first
    document.querySelectorAll(".navbar a").forEach(link => link.classList.remove("active"));

    // Bottom of page special case → Contact only
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 2) {
        document.querySelector(".navbar a[href*='contact']").classList.add("active");
        return; // stop here so nothing else gets active
    }

    // Normal section detection
    sections.forEach(current => {
        let sectionHeight = current.offsetHeight;
        let sectionTop = current.offsetTop - 50;
        let id = current.getAttribute("id");

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelector(".navbar a[href*=" + id + "]").classList.add("active");
        }
    });
});


const themeBtn = document.querySelector(".theme-btn");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    themeBtn.classList.toggle("sun");

    localStorage.setItem("saved-theme", getCurrentTheme());
    localStorage.setItem("saved-icon", getCurrentIcon());
});

const getCurrentTheme = () => document.body.classList.contains("dark-theme") ? "dark" : "light";
const getCurrentIcon = () => themeBtn.classList.contains("sun") ? "sun" : "moon";

const savedTheme = localStorage.getItem("saved-theme");
const savedIcon = localStorage.getItem("saved-icon");

if(savedTheme){
    document.body.classList[savedTheme === "dark" ? "add" : "remove"]("dark-theme");
    themeBtn.classList[savedIcon === "sun" ? "add" : "remove"]("sun");
}

const menuBtn = document.querySelector(".nav-menu-btn");
const closeBtn = document.querySelector(".nav-close-btn");
const navigation = document.querySelector(".navbar");
const navItems = document.querySelectorAll(".nav-items a")

menuBtn.addEventListener("click", () => {
    navigation.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    navigation.classList.remove("active");
});

navItems.forEach((navItem) => {
    navItem.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});
