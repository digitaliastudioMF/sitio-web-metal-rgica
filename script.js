document.addEventListener('DOMContentLoaded', () => {

    // efecto de desplazamiento de la barra de navegacion
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Alternar menú móvil
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links'); // Descomenta esta línea

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active'); // Esto mostrará/ocultará el menú
        // Opcional: cambiar el icono de barras a una 'X'
        const icon = mobileBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    });

    // desplazamiento suave para enlaces de anclaje
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // ajuste para altura de encabezado fija
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Interaccion para animaciones de desplazamiento
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // envio de formulario
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // retroalimentacion visual simple
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Mensaje Enviado';
            btn.style.backgroundColor = '#25D366'; // Green success
            btn.style.borderColor = '#25D366';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = '';
                btn.style.borderColor = '';
                form.reset();
            }, 3000);
        });
    });
});

function sendWhatsApp() {
    // 1. Obtenemos los valores de los campos
    const name = document.getElementById('form_name').value;
    const service = document.getElementById('form_service').value;
    const message = document.getElementById('form_message').value;
    
    // 2. Tu número de teléfono (sin el + ni espacios)
    const phone = "5493462372675";   //aca se cambia el numero de telefono segun cliente

    // 3. Validamos que no estén vacíos
    if(name === "" || message === "") {
        alert("Por favor, completa tu nombre y el detalle del proyecto.");
        return;
    }

    // 4. Creamos el texto con formato para WhatsApp
    const text = `*Nueva Consulta MetalTech*%0A` + 
                 `*Nombre:* ${name}%0A` + 
                 `*Servicio:* ${service}%0A` + 
                 `*Mensaje:* ${message}`;
    
    // 5. Abrimos WhatsApp en una pestaña nueva
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}