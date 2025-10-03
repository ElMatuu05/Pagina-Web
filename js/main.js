// ===== VIDEOS DE YOUTUBE =====
function initYouTubeVideos() {
    console.log('🎬 Videos de YouTube integrados correctamente');
}

// ===== NAVEGACIÓN SUAVE =====
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link, .cta-button[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== EFECTOS DE SCROLL =====
function initScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que deben aparecer con animación
    const animatedElements = document.querySelectorAll(
        '.video-card, .feature-card, .stat-card, .info-content'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== HEADER DINÁMICO =====
function initDynamicHeader() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        // Ocultar/mostrar header al hacer scroll
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
    
    header.style.transition = 'all 0.3s ease';
}

// ===== LAZY LOADING DE YOUTUBE EMBEDS =====
function initYouTubeLazyLoading() {
    const youtubeContainers = document.querySelectorAll('.youtube-video-container');
    
    const youtubeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const iframe = entry.target.querySelector('iframe');
                if (iframe && !iframe.hasAttribute('data-loaded')) {
                    // Marcar como cargado
                    iframe.setAttribute('data-loaded', 'true');
                    console.log('🎥 Video de YouTube cargado:', iframe.title);
                }
                youtubeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    youtubeContainers.forEach(container => {
        youtubeObserver.observe(container);
    });
}

// ===== INDICADOR DE CARGA =====
function showPageLoader() {
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-spinner"></div>
            <p>Cargando contenido sobre tardigrados...</p>
        </div>
    `;
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .loader-content {
            text-align: center;
        }
        .loader-spinner {
            width: 60px;
            height: 60px;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top: 3px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(loader);
    
    // Ocultar loader cuando la página esté completamente cargada
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 500);
        }, 1000);
    });
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    // Mostrar indicador de carga
    showPageLoader();
    
    // Inicializar videos de YouTube
    initYouTubeVideos();
    
    // Inicializar otras funcionalidades
    initSmoothScroll();
    initScrollEffects();
    initDynamicHeader();
    initYouTubeLazyLoading();
    
    // Manejar cambio de orientación en móviles
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            // Reajustar iframes de YouTube después del cambio de orientación
            const youtubeContainers = document.querySelectorAll('.youtube-video-container');
            youtubeContainers.forEach(container => {
                const iframe = container.querySelector('iframe');
                if (iframe) {
                    iframe.style.height = container.offsetWidth * 0.5625 + 'px'; // Aspect ratio 16:9
                }
            });
        }, 100);
    });
    
    // Prevenir zoom al hacer doble tap en iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    console.log('🎬 Página de Tardigrados iniciada correctamente');
    console.log('🎥 Videos de YouTube integrados');
    console.log('👥 Desarrollado por: Facundo Guido, Matias Martinez, Mathias Torasso');
    console.log('🏫 Facultad de La Pampa - Sede Exactas y Naturales');
});