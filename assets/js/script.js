$(document).ready(function () {

    /* =========================
       MENU RESPONSIVE
    ========================== */

    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });

    $(window).on('scroll load', function () {

        // cerrar menú móvil al hacer scroll
        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        // botón scroll top
        if (window.scrollY > 300) {
            $('#scroll-top').addClass('active');
        } else {
            $('#scroll-top').removeClass('active');
        }

        // navbar activa según sección
        $('section').each(function () {

            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top >= offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }

        });

    });


    /* =========================
       SCROLL SUAVE
    ========================== */

    $('a[href*="#"]').on('click', function (e) {

        e.preventDefault();

        $('html, body').animate(
            {
                scrollTop: $($(this).attr('href')).offset().top,
            },
            500,
            'linear'
        );

    });


    /* =========================
       FORMULARIO CONTACTO
    ========================== */

    $("#contact-form").submit(function (event) {

        event.preventDefault();

        emailjs.init({
            publicKey: "9bafBCiqI-I816j3s"
        });

        Swal.fire({
            title: "Enviando mensaje...",
            text: "Por favor espera",
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        emailjs.sendForm(
            'service_ywt513v',
            'template_y18jtme',
            '#contact-form'
        )

        .then(function () {

            Swal.fire({
                icon: "success",
                title: "¡Mensaje enviado!",
                text: "Gracias por contactarme. Te responderé pronto."
            });

            $("#contact-form")[0].reset();

        })

        .catch(function () {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No fue posible enviar el mensaje."
            });

        });

    });

});

// =========================
// THEME TOGGLE
// =========================

const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        localStorage.setItem("theme", "dark");
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});


/* =========================
   CAMBIO DE TÍTULO
========================== */

document.addEventListener('visibilitychange', function () {

    if (document.visibilityState === "visible") {

        document.title = "Oswaldo Valentín | Portafolio";

        $("#favicon").attr(
            "href",
            "./assets/images/yoo.png"
        );

    } else {

        document.title = "👋 ¡Vuelve pronto!";

        $("#favicon").attr(
            "href",
            "./assets/images/yoo.png"
        );

    }

});


/* =========================
   EFECTO TYPING
========================== */

const typed = new Typed(".typing-text", {

    strings: [

        "el Desarrollo Web",
        "el Desarrollo Full Stack",
        "las Aplicaciones Móviles",
        "el Cloud Computing",
        "la Seguridad Informática",
        "las Bases de Datos",
        "la Infraestructura TI",
        "las Redes y Servidores",
        "la Computación en la Nube",
        "la Virtualización"

    ],

    loop: true,
    typeSpeed: 60,
    backSpeed: 35,
    backDelay: 1500

});


/* =========================
   TILT EFFECT
========================== */

VanillaTilt.init(document.querySelectorAll(".tilt"), {

    max: 10,
    speed: 400,
    glare: true,
    "max-glare": 0.2

});


/* =========================
   SCROLL REVEAL
========================== */

const srtop = ScrollReveal({

    origin: 'top',
    distance: '60px',
    duration: 1200,
    reset: false

});


/* HOME */

srtop.reveal('.home .content h2', { delay: 200 });

srtop.reveal('.home .content p', { delay: 300 });

srtop.reveal('.home .content .btn', { delay: 400 });

srtop.reveal('.home .image', { delay: 500 });

srtop.reveal('.social-icons li', {

    interval: 100

});


/* ABOUT */

srtop.reveal('.about .image', { delay: 200 });

srtop.reveal('.about .content', { delay: 300 });


/* SKILLS */

srtop.reveal('.skills .container', { delay: 200 });

srtop.reveal('.skills .bar', {

    interval: 100

});


/* EDUCATION */

srtop.reveal('.education .box', {

    interval: 200

});


/* WORK */

srtop.reveal('.work .box', {

    interval: 200

});


/* EXPERIENCE */

srtop.reveal('.experience .container', {

    interval: 200

});


/* CONTACT */

srtop.reveal('.contact .container', {

    delay: 300

});

