// Wacht tot de pagina volledig is geladen
document.addEventListener('DOMContentLoaded', () => {

    // 1. Smooth Scroll voor navigatie links
    const links = document.querySelectorAll('nav a');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 70, // 70px marge voor de navbar
                behavior: 'smooth'
            });
        });
    });

    // 2. Scroll Reveal Effect (Tekst verschijnt bij scrollen)
    const observerOptions = {
        threshold: 0.15 // Hoeveel procent van de sectie zichtbaar moet zijn
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Pas het effect toe op alle content containers
    const sections = document.querySelectorAll('.container');
    sections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(30px)";
        section.style.transition = "all 0.8s ease-out";
        observer.observe(section);
    });

    // 3. Navbar Styling bij scrollen
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
            nav.style.padding = "1rem 5%";
            nav.style.position = "fixed";
            nav.style.top = "0";
            nav.style.width = "100%";
            nav.style.zIndex = "1000";
            nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        } else {
            nav.style.position = "relative";
            nav.style.backgroundColor = "transparent";
            nav.style.boxShadow = "none";
        }
    });

});
