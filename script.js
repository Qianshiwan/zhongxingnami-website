// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initSlider();
    initTeamSlider();
    initNavigation();
    initScrollAnimations();
    initMobileMenu();
    initContactForm();
    initSmoothScroll();
    initHonorModal();
});

// 团队照片轮播功能
function initTeamSlider() {
    const teamSlides = document.querySelectorAll('.team-slide');
    const teamDots = document.querySelectorAll('.team-dot');
    
    if (teamSlides.length === 0) return;
    
    let currentTeamSlide = 0;
    const totalTeamSlides = teamSlides.length;
    let teamSlideInterval;

    // 显示指定幻灯片
    function showTeamSlide(index) {
        teamSlides.forEach((slide, i) => {
            slide.classList.remove('active');
            teamDots[i].classList.remove('active');
        });
        
        teamSlides[index].classList.add('active');
        teamDots[index].classList.add('active');
        currentTeamSlide = index;
    }

    // 下一张幻灯片
    function nextTeamSlide() {
        const next = (currentTeamSlide + 1) % totalTeamSlides;
        showTeamSlide(next);
    }

    // 自动播放
    function startTeamAutoPlay() {
        teamSlideInterval = setInterval(nextTeamSlide, 3000);
    }

    // 停止自动播放
    function stopTeamAutoPlay() {
        clearInterval(teamSlideInterval);
    }

    // 点击指示器切换
    teamDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopTeamAutoPlay();
            showTeamSlide(index);
            startTeamAutoPlay();
        });
    });

    // 鼠标悬停时暂停
    const teamSlider = document.querySelector('.team-slider');
    if (teamSlider) {
        teamSlider.addEventListener('mouseenter', stopTeamAutoPlay);
        teamSlider.addEventListener('mouseleave', startTeamAutoPlay);
    }

    // 开始自动播放
    startTeamAutoPlay();
}

// 轮播图功能
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;

    // 显示指定幻灯片
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    // 下一张幻灯片
    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        showSlide(next);
    }

    // 自动播放
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    // 停止自动播放
    function stopAutoPlay() {
        clearInterval(slideInterval);
    }

    // 点击指示器切换
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoPlay();
            showSlide(index);
            startAutoPlay();
        });
    });

    // 鼠标悬停时暂停
    const slider = document.querySelector('.hero-slider');
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);

    // 开始自动播放
    startAutoPlay();
}

// 导航栏功能
function initNavigation() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav a');
    const sections = document.querySelectorAll('section[id]');

    // 滚动时添加阴影效果
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });

    // 滚动时更新导航激活状态
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// 滚动动画
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.product-card, .feature, .application-item, .news-card, .stat-item'
    );

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// 移动端菜单
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    let isOpen = false;

    menuBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        
        if (isOpen) {
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.top = '80px';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.background = 'rgba(255, 255, 255, 0.98)';
            nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            nav.style.padding = '20px';
            
            const ul = nav.querySelector('ul');
            ul.style.flexDirection = 'column';
            ul.style.gap = '20px';
            ul.style.alignItems = 'center';
            
            menuBtn.children[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            menuBtn.children[1].style.opacity = '0';
            menuBtn.children[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            nav.style.display = 'none';
            menuBtn.children[0].style.transform = '';
            menuBtn.children[1].style.opacity = '1';
            menuBtn.children[2].style.transform = '';
        }
    });

    // 点击导航链接后关闭菜单
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                isOpen = false;
                nav.style.display = 'none';
                menuBtn.children[0].style.transform = '';
                menuBtn.children[1].style.opacity = '1';
                menuBtn.children[2].style.transform = '';
            }
        });
    });

    // 窗口大小改变时重置菜单
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            nav.style.display = 'block';
            nav.style.position = '';
            nav.style.top = '';
            nav.style.left = '';
            nav.style.right = '';
            nav.style.background = '';
            nav.style.boxShadow = '';
            nav.style.padding = '';
            
            const ul = nav.querySelector('ul');
            ul.style.flexDirection = '';
            ul.style.gap = '';
            ul.style.alignItems = '';
            
            isOpen = false;
            menuBtn.children[0].style.transform = '';
            menuBtn.children[1].style.opacity = '1';
            menuBtn.children[2].style.transform = '';
        } else {
            nav.style.display = 'none';
        }
    });
}

// 联系表单
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };
        
        // 模拟表单提交
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '提交中...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('感谢您的留言！我们会尽快与您联系。');
            form.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 数字计数动画
function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-item .number');
    
    numbers.forEach(num => {
        const target = parseInt(num.textContent);
        const suffix = num.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const increment = target / 50;
        const duration = 1500;
        const stepTime = duration / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                num.textContent = target + suffix;
                clearInterval(timer);
            } else {
                num.textContent = Math.floor(current) + suffix;
            }
        }, stepTime);
    });
}

// 当关于我们部分进入视口时触发数字动画
const aboutSection = document.querySelector('.about');
if (aboutSection) {
    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                numberObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    numberObserver.observe(aboutSection);
}

// 添加页面加载完成后的淡入效果
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 荣誉资质弹窗功能
function initHonorModal() {
    const honorLink = document.getElementById('honorLink');
    const modal = document.getElementById('honorModal');
    const closeBtn = modal ? modal.querySelector('.close-btn') : null;
    
    console.log('Honor modal init:', { honorLink, modal, closeBtn });
    
    if (!honorLink || !modal) {
        console.error('Honor modal elements not found');
        return;
    }
    
    // 点击荣誉资质链接打开弹窗
    honorLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Opening honor modal');
        modal.style.display = 'flex';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // 点击关闭按钮关闭弹窗
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            console.log('Closing honor modal via close button');
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
            document.body.style.overflow = '';
        });
    }
    
    // 点击弹窗外部关闭弹窗
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            console.log('Closing honor modal via backdrop');
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
            document.body.style.overflow = '';
        }
    });
    
    // ESC键关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            console.log('Closing honor modal via ESC');
            modal.classList.remove('active');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
            document.body.style.overflow = '';
        }
    });
}
