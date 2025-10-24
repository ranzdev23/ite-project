document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll("nav a, .nav-link");
    
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
               
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                setTimeout(() => {
                    const aniElements = targetSection.querySelectorAll(
                        ".pop, .left, .right"
                    );
                    aniElements.forEach(el => {
                        el.style.animation = "none";
                        void el.offsetWidth; 
                        el.style.animation = "";
                    });
                }, 150); 
            }
        });
    });
});
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    const animatedElements = document.querySelectorAll('.value-item, .product-card');
    animatedElements.forEach(el => observer.observe(el));
});