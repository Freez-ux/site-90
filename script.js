// Эффект следа курсора
document.addEventListener('DOMContentLoaded', function() {
    const cursorTrail = document.querySelector('.cursor-trail');
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    // Отслеживание движения мыши
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Анимация следа курсора
    function animateTrail() {
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        
        cursorTrail.style.left = trailX - 10 + 'px';
        cursorTrail.style.top = trailY - 10 + 'px';
        
        requestAnimationFrame(animateTrail);
    }
    animateTrail();

    // Эффект печатания для текста
    const typingElements = document.querySelectorAll('.typing-text');
    typingElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        setTimeout(typeWriter, 1000);
    });

    // Плавная прокрутка для навигации
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Анимация прогресс-баров при скролле
    const progressBars = document.querySelectorAll('.progress-fill');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.setProperty('--width', width + '%');
                progressBar.style.width = width + '%';
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    // Эффект мерцания для заголовков
    const glitchElements = document.querySelectorAll('.glitch');
    glitchElements.forEach(element => {
        setInterval(() => {
            element.style.animation = 'none';
            setTimeout(() => {
                element.style.animation = 'glitch 2s infinite';
            }, 10);
        }, 5000);
    });

    // Случайные эффекты пикселей
    function createPixelEffect() {
        const pixel = document.createElement('div');
        pixel.style.position = 'fixed';
        pixel.style.width = '4px';
        pixel.style.height = '4px';
        pixel.style.background = ['#ff00ff', '#00ffff', '#ffff00'][Math.floor(Math.random() * 3)];
        pixel.style.left = Math.random() * window.innerWidth + 'px';
        pixel.style.top = Math.random() * window.innerHeight + 'px';
        pixel.style.pointerEvents = 'none';
        pixel.style.zIndex = '1000';
        
        document.body.appendChild(pixel);
        
        setTimeout(() => {
            pixel.style.opacity = '0';
            pixel.style.transform = 'scale(0)';
            pixel.style.transition = 'all 1s ease-out';
            setTimeout(() => {
                document.body.removeChild(pixel);
            }, 1000);
        }, 2000);
    }

    // Создаем случайные пиксели каждые 3 секунды
    setInterval(createPixelEffect, 3000);

    // Эффект неонового свечения для ссылок
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.textShadow = '0 0 10px currentColor, 0 0 20px currentColor';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.textShadow = '';
        });
    });

    // Анимация появления элементов при скролле
    const sections = document.querySelectorAll('.section');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });

    // Эффект киберпанк-матрицы для фона
    function createMatrixEffect() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '-1';
        canvas.style.opacity = '0.1';
        
        document.body.appendChild(canvas);
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        const charArray = chars.split('');
        
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = [];
        
        for (let i = 0; i < columns; i++) {
            drops[i] = 1;
        }
        
        function drawMatrix() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#00ff00';
            ctx.font = fontSize + 'px monospace';
            
            for (let i = 0; i < drops.length; i++) {
                const text = charArray[Math.floor(Math.random() * charArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        
        setInterval(drawMatrix, 50);
    }

    // Запускаем матричный эффект
    createMatrixEffect();

    // Эффект статического шума
    function createStaticNoise() {
        const noise = document.createElement('div');
        noise.style.position = 'fixed';
        noise.style.top = '0';
        noise.style.left = '0';
        noise.style.width = '100%';
        noise.style.height = '100%';
        noise.style.background = `
            repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(0, 255, 0, 0.03) 2px,
                rgba(0, 255, 0, 0.03) 4px
            )
        `;
        noise.style.pointerEvents = 'none';
        noise.style.zIndex = '1001';
        noise.style.animation = 'scanlines 0.1s linear infinite';
        
        document.body.appendChild(noise);
    }

    createStaticNoise();

    // Эффект загрузки страницы
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 1s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Звуковые эффекты (визуальная имитация)
    function createSoundWave() {
        const wave = document.createElement('div');
        wave.style.position = 'fixed';
        wave.style.bottom = '20px';
        wave.style.right = '20px';
        wave.style.width = '60px';
        wave.style.height = '20px';
        wave.style.background = 'linear-gradient(90deg, #ff00ff, #00ffff, #ffff00)';
        wave.style.borderRadius = '10px';
        wave.style.opacity = '0.7';
        wave.style.zIndex = '1000';
        wave.style.animation = 'pulse 1s infinite';
        
        document.body.appendChild(wave);
        
        setTimeout(() => {
            document.body.removeChild(wave);
        }, 3000);
    }

    // Создаем звуковые волны при клике
    document.addEventListener('click', createSoundWave);

    // Эффект размытия при наведении на портфолио
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.filter = 'blur(0px)';
            this.style.transform = 'scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.filter = 'blur(0px)';
            this.style.transform = 'scale(1)';
        });
    });

    // Случайные цветовые вспышки
    function createColorFlash() {
        const flash = document.createElement('div');
        flash.style.position = 'fixed';
        flash.style.top = '0';
        flash.style.left = '0';
        flash.style.width = '100%';
        flash.style.height = '100%';
        flash.style.background = ['#ff00ff', '#00ffff', '#ffff00'][Math.floor(Math.random() * 3)];
        flash.style.opacity = '0.1';
        flash.style.pointerEvents = 'none';
        flash.style.zIndex = '999';
        flash.style.animation = 'fadeInOut 0.5s ease';
        
        document.body.appendChild(flash);
        
        setTimeout(() => {
            document.body.removeChild(flash);
        }, 500);
    }

    // Добавляем CSS для анимации вспышек
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; }
            50% { opacity: 0.1; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // Случайные вспышки каждые 10 секунд
    setInterval(createColorFlash, 10000);

    // Эффект печатающей машинки для консоли
    console.log('%cДобро пожаловать в консоль разработчика!', 'color: #00ff00; font-size: 20px; font-weight: bold;');
    console.log('%cЭтот сайт создан в стиле 90-х годов!', 'color: #ff00ff; font-size: 16px;');
    console.log('%cНаслаждайтесь ретро-эстетикой!', 'color: #ffff00; font-size: 14px;');
});
