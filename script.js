/* ==========================================================================
   TJKT SMART NETWORK - ENTERPRISE IT LANDING PAGE SCRIPT 2026
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------------
       1. NAVBAR SCROLL EFFECT & MOBILE MENU
       ---------------------------------------------------------------------- */
    const navbar = document.querySelector('.navbar-container');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinksContainer = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky / Blur Navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button visibility
        const backToTopBtn = document.getElementById('backToTop');
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    });

    // Mobile Menu Toggle
    if (mobileToggle && navLinksContainer) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    // Scrollspy: active menu highlight on scroll
    const sections = document.querySelectorAll('section[id]');
    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const link = document.querySelector('.nav-links a[href*=' + sectionId + ']');

            if (link) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }
    window.addEventListener('scroll', scrollActive);


    /* ----------------------------------------------------------------------
       2. INTERACTIVE HERO CANVAS NETWORK PARTICLES
       ---------------------------------------------------------------------- */
    const canvas = document.getElementById('heroCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        function resizeCanvas() {
            width = canvas.width = canvas.parentElement.offsetWidth;
            height = canvas.height = canvas.parentElement.offsetHeight;
        }

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1.2;
                this.vy = (Math.random() - 0.5) * 1.2;
                this.radius = Math.random() * 2 + 1.5;
                this.color = Math.random() > 0.5 ? '#38BDF8' : '#2563EB';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        const particleCount = Math.min(Math.floor(width / 25), 60);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function connectParticles() {
            const maxDistance = 140;
            for (let a = 0; a < particles.length; a++) {
                for (let b = a + 1; b < particles.length; b++) {
                    const dx = particles[a].x - particles[b].x;
                    const dy = particles[a].y - particles[b].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < maxDistance) {
                        const alpha = (1 - dist / maxDistance) * 0.35;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            connectParticles();
            requestAnimationFrame(animateCanvas);
        }

        animateCanvas();
    }


    /* ----------------------------------------------------------------------
       3. ANIMATED STAT COUNTER (IntersectionObserver)
       ---------------------------------------------------------------------- */
    const statCounters = document.querySelectorAll('.stat-number');
    let counted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                statCounters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    const suffix = counter.getAttribute('data-suffix') || '';
                    const duration = 2000;
                    const startTime = performance.now();

                    function updateCount(currentTime) {
                        const elapsedTime = currentTime - startTime;
                        const progress = Math.min(elapsedTime / duration, 1);
                        // easeOutQuad
                        const currentVal = Math.floor(progress * (2 - progress) * target);
                        counter.innerText = currentVal + suffix;

                        if (progress < 1) {
                            requestAnimationFrame(updateCount);
                        } else {
                            counter.innerText = target + suffix;
                        }
                    }

                    requestAnimationFrame(updateCount);
                });
            }
        });
    }, { threshold: 0.5 });

    const statSection = document.querySelector('.statistik-section');
    if (statSection) {
        counterObserver.observe(statSection);
    }


    /* ----------------------------------------------------------------------
       4. SCROLL REVEAL ANIMATIONS
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));


    /* ----------------------------------------------------------------------
       5. SERVICE DETAILS MODAL POPUP
       ---------------------------------------------------------------------- */
    const serviceData = {
        'lan': {
            title: 'Instalasi Jaringan LAN Enterprise',
            icon: 'fa-solid fa-network-wired',
            category: 'Konektivitas Kabel',
            description: 'Layanan pemasangan kabel jaringan Cat6/Cat7 terstruktur untuk kantor, pabrik, sekolah, dan gedung bertingkat dengan standar industri internasional.',
            features: [
                'Pengkabelan terstruktur (Structured Cabling Cat6/Cat7)',
                'Pemasangan Modular Jack, Faceplate, & Patch Panel',
                'Pengujian Fluke Test & Labeling kabel presisi',
                'Penataan Rack Server & Cable Management rapi',
                'Garansi instalasi 1 tahun & Sertifikasi jaringan'
            ]
        },
        'router': {
            title: 'Konfigurasi Router Mikrotik & Cisco',
            icon: 'fa-solid fa-router',
            category: 'Routing & Bandwidth',
            description: 'Pengaturan dan optimalisasi trafik jaringan untuk memastikan pembagian kecepatan internet adil, aman, dan tanpa kendala lag.',
            features: [
                'Management Bandwidth (Queue Tree / Simple Queue)',
                'Konfigurasi Load Balancing & Failover Dual ISP',
                'Hotspot System dengan Billing / Voucher Code',
                'Setup VPN Remote Access & Site-to-Site (IPsec/Wireguard)',
                'Firewall Hardening & Anti DDoS Security'
            ]
        },
        'cctv': {
            title: 'Instalasi CCTV & Security System',
            icon: 'fa-solid fa-video',
            category: 'Keamanan Fisik',
            description: 'Pemasangan sistem kamera pengawas IP Camera 4K & NVR modern yang dapat dipantau secara real-time dari smartphone Anda di mana saja.',
            features: [
                'Pemasangan IP Camera Indoor/Outdoor Full HD & 4K',
                'Konfigurasi NVR / DVR Storage & Cloud Backup',
                'Integrasi Mobile Monitoring (iOS & Android)',
                'Fitur Smart Night Vision & Motion Detection Alarm',
                'Perawatan & Perbaikan sistem CCTV lama'
            ]
        },
        'fiber': {
            title: 'Fiber Optik (FO) Splicing & Cable',
            icon: 'fa-solid fa-bolt-lightning',
            category: 'Infrastruktur Kecepatan Tinggi',
            description: 'Solusi jaringan fiber optik antargedung atau antarruangan berjarak jauh dengan kecepatan transmisi data ultra stabil tanpa kendala induksi.',
            features: [
                'Penyambungan (Splicing) Kabel Fiber Optik Core Presisi',
                'Pengukuran Redaman dengan OTDR & Power Meter',
                'Penarikan Kabel FO Aerial (Udara) & Duct (Tanah)',
                'Pemasangan Media Converter & SFP Transceiver Module',
                'Perbaikan kabel FO putus (Emergency Repair 24/7)'
            ]
        },
        'wireless': {
            title: 'Wireless Network & High-Density Wi-Fi',
            icon: 'fa-solid fa-wifi',
            category: 'Konektivitas Nirkabel',
            description: 'Perancangan dan pemasangan Access Point enterprise untuk jangkauan sinyal Wi-Fi 6 luas tanpa dead-zone dan mampu menampung ratusan pengguna bersamaan.',
            features: [
                'Site Survey Heatmap Coverage Wi-Fi',
                'Pemasangan Enterprise Access Point (UniFi, Ruijie, Aruba)',
                'Seamless Roaming (pindah sinyal tanpa terputus)',
                'Isolasi Guest Network & Portal Login Kustom',
                'Penanganan Interferensi Sinyal & Band Steering'
            ]
        },
        'maintenance': {
            title: 'Maintenance & Auditing Jaringan',
            icon: 'fa-solid fa-shield-halved',
            category: 'Dukungan & Keamanan',
            description: 'Layanan perawatan rutin berkala dan audit sistem keamanan IT untuk mencegah downtime, kebocoran data, dan kerusakan perangkat lunak/keras.',
            features: [
                'Pemeriksaan rutin fisik & performa perangkat',
                'Backup konfigurasi otomatis & Firmware Update',
                'Network Monitoring System 24/7 (Zabbix/PRTG)',
                'Penanganan masalah darurat (On-call SLA Support)',
                'Laporan bulanan kesehatan jaringan & rekomendasi'
            ]
        }
    };

    const serviceModal = document.getElementById('serviceModal');
    const modalBody = document.getElementById('modalBody');
    const closeModalBtns = document.querySelectorAll('.close-modal');

    document.querySelectorAll('.btn-detail-service').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const serviceKey = btn.getAttribute('data-service');
            const data = serviceData[serviceKey];

            if (data && serviceModal && modalBody) {
                modalBody.innerHTML = `
                    <div class="modal-header-content">
                        <div class="modal-icon">
                            <i class="${data.icon}"></i>
                        </div>
                        <div>
                            <span class="badge-accent">${data.category}</span>
                            <h3>${data.title}</h3>
                        </div>
                    </div>
                    <p class="modal-desc">${data.description}</p>
                    <div class="modal-features">
                        <h4>Fitur & Keunggulan Layanan:</h4>
                        <ul>
                            ${data.features.map(f => `<li><i class="fa-solid fa-circle-check"></i> ${f}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="modal-action">
                        <a href="https://wa.me/6288985427956?text=Halo%20TJKT%20Smart%20Network,%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(data.title)}" target="_blank" class="btn-primary glow-btn">
                            <i class="fa-brands fa-whatsapp"></i> Konsultasi Layanan Ini
                        </a>
                    </div>
                `;
                serviceModal.classList.add('active');
                document.body.classList.add('no-scroll');
            }
        });
    });

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (serviceModal) serviceModal.classList.remove('active');
            if (lightboxModal) lightboxModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target === serviceModal) {
            serviceModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        }
    });


    /* ----------------------------------------------------------------------
       6. GALLERY LIGHTBOX MODAL
       ---------------------------------------------------------------------- */
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h4')?.innerText || 'Galeri Proyek';
            const desc = item.querySelector('p')?.innerText || '';

            if (img && lightboxModal && lightboxImg) {
                lightboxImg.src = img.src;
                if (lightboxCaption) {
                    lightboxCaption.innerHTML = `<strong>${title}</strong><br>${desc}`;
                }
                lightboxModal.classList.add('active');
                document.body.classList.add('no-scroll');
            }
        });
    });


    /* ----------------------------------------------------------------------
       7. TESTIMONIAL SLIDER / CAROUSEL
       ---------------------------------------------------------------------- */
    const sliderTrack = document.querySelector('.testimonial-track');
    const slides = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('testimonialDots');

    if (sliderTrack && slides.length > 0) {
        let currentIndex = 0;
        let slideInterval;

        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            if (dotsContainer) dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.testimonial-dots .dot');

        function updateSlider() {
            sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        }

        function goToSlide(index) {
            currentIndex = index;
            updateSlider();
            resetTimer();
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlider();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlider();
        }

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

        function startTimer() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function resetTimer() {
            clearInterval(slideInterval);
            startTimer();
        }

        startTimer();
    }


    /* ----------------------------------------------------------------------
       8. FAQ ACCORDION
       ---------------------------------------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                const answer = otherItem.querySelector('.faq-answer');
                answer.style.maxHeight = null;
            });

            // Open clicked if was not active
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });


    /* ----------------------------------------------------------------------
       9. BACK TO TOP BUTTON
       ---------------------------------------------------------------------- */
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
