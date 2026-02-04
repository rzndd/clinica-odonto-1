// ===== OdontoSmile - JavaScript Principal =====

document.addEventListener('DOMContentLoaded', function() {
    // ===== Menu Mobile =====
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    const header = document.getElementById('header');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        });
        
        // Fechar menu ao clicar em um link
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', function(e) {
            if (nav.classList.contains('active') && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // ===== Header com scroll =====
    let lastScroll = 0;
    const scrollThreshold = 100;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (header) {
            // Adiciona classe quando rolar
            if (currentScroll > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Esconde/mostra header baseado na direção do scroll
            if (currentScroll > scrollThreshold) {
                if (currentScroll > lastScroll) {
                    header.classList.add('hidden');
                } else {
                    header.classList.remove('hidden');
                }
            }
        }
        
        lastScroll = currentScroll;
    });
    
    // ===== Botão Voltar ao Topo =====
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===== Animação de entrada dos elementos =====
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Elementos para animar
    const animateElements = document.querySelectorAll('.feature-item, .service-card, .team-card, .benefit-item, .mission-item, .testimonial-card, .faq-item, .info-card, .service-full-card');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
    
    // ===== FAQ Accordion =====
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');
                
                // Fecha todos os outros
                faqItems.forEach(faq => faq.classList.remove('active'));
                
                // Toggle do atual
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
    
    // ===== Máscara de telefone =====
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 11) value = value.slice(0, 11);
            
            if (value.length > 0) {
                if (value.length <= 2) {
                    value = `(${value}`;
                } else if (value.length <= 6) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                } else if (value.length <= 10) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
                } else {
                    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
                }
            }
            
            e.target.value = value;
        });
    });
    
    // ===== Data mínima para agendamento =====
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const minDate = tomorrow.toISOString().split('T')[0];
        input.setAttribute('min', minDate);
        
        // Máximo de 90 dias
        const maxDate = new Date(today);
        maxDate.setDate(maxDate.getDate() + 90);
        input.setAttribute('max', maxDate.toISOString().split('T')[0]);
        
        // Bloquear domingos
        input.addEventListener('input', function() {
            const selectedDate = new Date(this.value + 'T00:00:00');
            if (selectedDate.getDay() === 0) {
                alert('Não atendemos aos domingos. Por favor, selecione outro dia.');
                this.value = '';
            }
        });
    });
    
    // ===== Smooth scroll para links internos =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== Formulário - feedback visual =====
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const button = form.querySelector('button[type="submit"]');
            if (button && !button.disabled) {
                const originalContent = button.innerHTML;
                button.disabled = true;
                button.setAttribute('data-original', originalContent);
                button.innerHTML = `
                    <svg class="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 20px; height: 20px;">
                        <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="32"/>
                    </svg>
                    <span>Enviando...</span>
                `;
            }
        });
    });
    
    // ===== Contador animado para números =====
    const counters = document.querySelectorAll('.stat-number, .counter');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = counter.innerText.replace(/\D/g, '');
                const prefix = counter.innerText.match(/^[^\d]*/)?.[0] || '';
                const suffix = counter.innerText.match(/[^\d]*$/)?.[0] || '';
                
                if (target) {
                    animateCounter(counter, parseInt(target), prefix, suffix);
                }
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
    
    function animateCounter(element, target, prefix, suffix) {
        let current = 0;
        const increment = target / 50;
        const duration = 2000;
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.innerText = prefix + Math.floor(current).toLocaleString('pt-BR') + suffix;
        }, stepTime);
    }
    
    // ===== Lazy loading de imagens =====
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // ===== Typing effect para hero =====
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const words = ['cuidado', 'tratamento', 'atendimento', 'profissionalismo'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentWord.length) {
                setTimeout(() => isDeleting = true, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
            
            const speed = isDeleting ? 50 : 100;
            setTimeout(type, speed);
        }
        
        setTimeout(type, 1000);
    }
    
    // ===== Parallax simples =====
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.dataset.parallax) || 0.5;
                el.style.transform = `translateY(${scrollY * speed}px)`;
            });
        });
    }
    
    console.log('🦷 OdontoSmile - Site carregado com sucesso!');
    
    // ===== Validação em Tempo Real =====
    initFormValidation();
});

// ===== Sistema de Validação de Formulários =====
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Validação ao perder foco
            input.addEventListener('blur', () => validateField(input));
            
            // Validação ao digitar (com debounce)
            let timeout;
            input.addEventListener('input', () => {
                clearTimeout(timeout);
                timeout = setTimeout(() => validateField(input), 500);
            });
        });
        
        // Validação ao submeter
        form.addEventListener('submit', (e) => {
            let isValid = true;
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                const firstError = form.querySelector('.is-invalid');
                if (firstError) {
                    firstError.focus();
                }
                if (window.showToast) {
                    showToast('Por favor, corrija os erros no formulário', 'error');
                }
            }
        });
    });
}

function validateField(input) {
    const formGroup = input.closest('.form-group');
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove estados anteriores
    input.classList.remove('is-valid', 'is-invalid');
    if (formGroup) {
        formGroup.classList.remove('has-error');
        const existingError = formGroup.querySelector('.form-error');
        if (existingError) existingError.remove();
    }
    
    // Verifica se é obrigatório
    if (input.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo é obrigatório';
    }
    
    // Validações específicas por tipo
    if (value && isValid) {
        switch (input.type) {
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Digite um e-mail válido';
                }
                break;
                
            case 'tel':
                const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
                if (!phoneRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Digite um telefone válido: (99) 99999-9999';
                }
                break;
                
            case 'date':
                const selectedDate = new Date(value + 'T00:00:00');
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (selectedDate <= today) {
                    isValid = false;
                    errorMessage = 'Selecione uma data futura';
                } else if (selectedDate.getDay() === 0) {
                    isValid = false;
                    errorMessage = 'Não atendemos aos domingos';
                }
                break;
        }
        
        // Validação de tamanho mínimo
        const minLength = input.getAttribute('minlength');
        if (minLength && value.length < parseInt(minLength)) {
            isValid = false;
            errorMessage = `Mínimo de ${minLength} caracteres`;
        }
    }
    
    // Aplica estados visuais
    if (value || input.hasAttribute('required')) {
        input.classList.add(isValid ? 'is-valid' : 'is-invalid');
        
        if (!isValid && formGroup) {
            formGroup.classList.add('has-error');
            const errorEl = document.createElement('span');
            errorEl.className = 'form-error';
            errorEl.textContent = errorMessage;
            formGroup.appendChild(errorEl);
        }
    }
    
    return isValid;
}

// ===== Before/After Slider =====
function initBeforeAfterSliders() {
    const sliders = document.querySelectorAll('.before-after-slider');
    
    sliders.forEach(slider => {
        const handle = slider.querySelector('.before-after-handle');
        const afterImage = slider.querySelector('.after-image');
        let isDragging = false;
        
        const updateSlider = (x) => {
            const rect = slider.getBoundingClientRect();
            let percentage = ((x - rect.left) / rect.width) * 100;
            percentage = Math.max(0, Math.min(100, percentage));
            
            handle.style.left = `${percentage}%`;
            afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
        };
        
        slider.addEventListener('mousedown', (e) => {
            isDragging = true;
            updateSlider(e.clientX);
        });
        
        slider.addEventListener('touchstart', (e) => {
            isDragging = true;
            updateSlider(e.touches[0].clientX);
        });
        
        document.addEventListener('mousemove', (e) => {
            if (isDragging) updateSlider(e.clientX);
        });
        
        document.addEventListener('touchmove', (e) => {
            if (isDragging) updateSlider(e.touches[0].clientX);
        });
        
        document.addEventListener('mouseup', () => isDragging = false);
        document.addEventListener('touchend', () => isDragging = false);
    });
}

// Initialize sliders when DOM is ready
document.addEventListener('DOMContentLoaded', initBeforeAfterSliders);

// CSS adicional injetado dinamicamente
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .spinner {
        animation: spin 1s linear infinite;
    }
    
    img.loaded {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    .header.hidden {
        transform: translateY(-100%);
    }
`;
document.head.appendChild(style);
