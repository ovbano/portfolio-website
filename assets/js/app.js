/* =========================================================
   PARTICLES CONFIG
========================================================= */

function loadParticles(theme = "light") {

    // destruir partículas anteriores
    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom[0].pJS.fn.vendors.destroypJS();
        window.pJSDom = [];
    }

    // colores según tema
    const isDark = theme === "dark";

    const particleColor = isDark ? "#8b5cf6" : "#2506ad";
    const lineColor = isDark ? "#6366f1" : "#4f46e5";

    particlesJS('particles-js', {

        particles: {

            number: {
                value: 55,
                density: {
                    enable: true,
                    value_area: 900
                }
            },

            color: {
                value: particleColor
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5,
                random: true,
                anim: {
                    enable: true,
                    speed: 0.8,
                    opacity_min: 0.2,
                    sync: false
                }
            },

            size: {
                value: 4,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.3,
                    sync: false
                }
            },

            line_linked: {
                enable: true,
                distance: 140,
                color: lineColor,
                opacity: 0.25,
                width: 1
            },

            move: {
                enable: true,
                speed: 1.8,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false,
            }
        },

        interactivity: {

            detect_on: "canvas",

            events: {

                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
            },

            modes: {

                grab: {
                    distance: 180,
                    line_linked: {
                        opacity: 0.7
                    }
                },

                push: {
                    particles_nb: 3
                }
            }
        },

        retina_detect: true
    });
}

/* =========================================================
   INIT PARTICLES
========================================================= */

const currentTheme = localStorage.getItem("theme") || "light";

loadParticles(currentTheme);

/* =========================================================
   UPDATE PARTICLES ON THEME CHANGE
========================================================= */

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    const darkMode = document.body.classList.contains("dark-theme");

    loadParticles(darkMode ? "dark" : "light");

});