document.addEventListener('DOMContentLoaded', () => {
    
    // Step switcher logic
    const stepItems = document.querySelectorAll('.step-item');
    const visualContainer = document.getElementById('step-visual');
    
    const visuals = {
        1: '<div class="visual-content">📄 <br>PDF Loaded</div>',
        2: '<div class="visual-content" style="color:var(--accent)">[ REDACTED ] <br>Pattern Matched</div>',
        3: '<div class="visual-content">⬇️ <br>Download Safe file</div>'
    };

    function setActiveStep(stepNum) {
        stepItems.forEach(item => item.classList.remove('active'));
        const activeItem = document.querySelector(`.step-item[data-step="${stepNum}"]`);
        if (activeItem) activeItem.classList.add('active');
        
        // Update visual
        visualContainer.innerHTML = visuals[stepNum] || visuals[1];
        
        // Add fade animation class
        visualContainer.classList.remove('fade-in');
        void visualContainer.offsetWidth; // Trigger reflow
        visualContainer.classList.add('fade-in');
    }

    stepItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const step = item.getAttribute('data-step');
            setActiveStep(step);
        });
    });

    // Initialize first step
    setActiveStep(1);

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 12, 0.9)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
            navbar.style.boxShadow = 'none';
        }
    });

    // Text Reveal on Scroll (Simple implementation)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});
