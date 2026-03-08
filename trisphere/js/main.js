document.addEventListener('DOMContentLoaded', () => {
    // Footer Year Injection
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const headerOverlay = document.querySelector('.header-overlay');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            if (headerOverlay) headerOverlay.classList.toggle('menu-open');
        });
    }

    // Navigation Active State
    const normalizeToFile = (value) => {
        if (!value) return "";
        let v = value.trim().replace(/^(\.\/|\/)+/, "").split("?")[0].split("#")[0];
        return v || "index.html";
    };
      
    const currentFile = normalizeToFile(
        window.location.pathname.split("/").pop() || "index.html"
    );
      
    const menuLinks = document.querySelectorAll(".nav-menu a");
      
    menuLinks.forEach((link) => {
        const hrefAttr = link.getAttribute("href");
        const linkFile = normalizeToFile(hrefAttr);
      
        if (linkFile === currentFile) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
    });

    // Scroll Fade-in Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            const el = entry.target;
            const fromLeft = el.classList.contains('fade-in-from-left');
            if (fromLeft) {
                if (entry.isIntersecting) {
                    el.classList.add('is-visible');
                } else {
                    el.classList.remove('is-visible');
                }
            } else if (entry.isIntersecting) {
                el.classList.add('is-visible');
                obs.unobserve(el);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
        observer.observe(section);
    });

    // Header scroll state
    const headerOverlayEl = document.querySelector('.header-overlay');
    const SCROLL_THRESHOLD = 15;
    const isHomepage = document.querySelector('.hero-fullscreen') !== null;

    if (headerOverlayEl) {
        if (isHomepage) {
            const updateHeaderScroll = () => {
                if (window.scrollY > SCROLL_THRESHOLD) {
                    headerOverlayEl.classList.add('header-scrolled');
                } else {
                    headerOverlayEl.classList.remove('header-scrolled');
                }
            };
            window.addEventListener('scroll', updateHeaderScroll, { passive: true });
            updateHeaderScroll();
        } else {
            // Non-homepage: Header is always in 'scrolled' (solid) state
            headerOverlayEl.classList.add('header-scrolled');
            headerOverlayEl.style.transition = 'none';
        }
        
        document.documentElement.classList.remove('preload-header-scrolled');
    }

    // Hero scroll indicator
    const heroScrollBtn = document.querySelector('.hero-scroll-indicator');
    if (heroScrollBtn) {
        heroScrollBtn.addEventListener('click', () => {
            const hero = document.querySelector('.hero-fullscreen');
            const next = hero && hero.nextElementSibling;
            if (next) {
                const header = document.querySelector('.header-overlay');
                const headerHeight = header ? header.getBoundingClientRect().height : 0;
                const scrollOffset = 50; /* scroll a little further past the next section */
                const top = next.getBoundingClientRect().top + window.scrollY - headerHeight + scrollOffset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    }

    // Video Panel Hover & Crossfade
    const videoPanels = document.querySelectorAll('.video-panel');
    videoPanels.forEach(panel => {
        const videos = panel.querySelectorAll('video');
        if (videos.length === 0) return;

        const activeVideo = panel.querySelector('video.active') || videos[0];

        const loadDeferredVideos = () => {
            videos.forEach(v => {
                const src = v.getAttribute('data-src');
                if (src) {
                    v.setAttribute('src', src);
                    v.removeAttribute('data-src');
                }
            });
        };

        const revealVideoAndPlay = () => {
            panel.classList.add('is-video-ready');
            const playPromise = activeVideo.play();
            if (playPromise !== undefined) playPromise.catch(() => {});
        };

        videos.forEach((v, index) => {
            v.loop = false;
            v.pause();
            
            v.addEventListener('ended', () => {
                if (v.classList.contains('active')) {
                    v.classList.remove('active');
                    
                    const nextIndex = (index + 1) % videos.length;
                    const nextVideo = videos[nextIndex];
                    
                    nextVideo.currentTime = 0;
                    nextVideo.classList.add('active');
                    if (panel.matches(':hover')) {
                        const playPromise = nextVideo.play();
                        if (playPromise !== undefined) {
                            playPromise.catch(() => {});
                        }
                    }
                }
            });
        });

        panel.addEventListener('mouseenter', () => {
            loadDeferredVideos();
            if (activeVideo.readyState >= 3) {
                revealVideoAndPlay();
            } else {
                const onReady = () => {
                    if (panel.matches(':hover')) revealVideoAndPlay();
                    activeVideo.removeEventListener('canplaythrough', onReady);
                    activeVideo.removeEventListener('canplay', onReady);
                };
                activeVideo.addEventListener('canplaythrough', onReady);
                activeVideo.addEventListener('canplay', onReady);
            }
        });

        panel.addEventListener('mouseleave', () => {
            const activeVid = panel.querySelector('video.active');
            if (activeVid) {
                activeVid.pause();
            }
        });
    });

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            const botcheck = document.getElementById('botcheck');
            if (botcheck && botcheck.checked) return;

            const data = new FormData(contactForm);
            const action = contactForm.action;

            formStatus.innerHTML = "Processing...";
            
            try {
                const response = await fetch(action, {
                    method: contactForm.method,
                    body: data,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.innerHTML = "<span style='color: #10B981;'>Inquiry submitted successfully. We will be in touch shortly.</span>";
                    contactForm.reset();
                } else {
                    const jsonData = await response.json().catch(() => ({}));
                    let errorMsg = "Submission failed.";
                    if (jsonData.body?.message) errorMsg = jsonData.body.message;
                    else if (jsonData.message) errorMsg = jsonData.message;
                    else if (jsonData.errors) errorMsg = jsonData.errors.map(e => e.message).join(", ");
                    formStatus.innerHTML = `<span style='color: #EF4444;'>${errorMsg}</span>`;
                }
            } catch (error) {
                formStatus.innerHTML = "<span style='color: #EF4444;'>There was a network error. Please try again later.</span>";
            }
        });
    }

    // Anchor Links for Target Highlighting
    let highlightOverlay = document.querySelector('.highlight-overlay');
    if (!highlightOverlay) {
        highlightOverlay = document.createElement('div');
        highlightOverlay.className = 'highlight-overlay';
        document.body.appendChild(highlightOverlay);
    }

    const clearHighlight = () => {
        highlightOverlay.classList.remove('active');
        document.querySelectorAll('.highlight-target').forEach(el => {
            el.classList.remove('highlight-target');
        });
        if (window.location.hash) {
            history.replaceState(null, null, window.location.pathname + window.location.search);
        }
    };

    highlightOverlay.addEventListener('click', clearHighlight);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') clearHighlight();
    });

    const highlightTarget = (hash) => {
        if (!hash || hash === '#') return;
        
        try {
            const targetElement = document.querySelector(hash);
            if (targetElement && targetElement.classList.contains('service-column-card')) {
                if (targetElement.classList.contains('fade-in-section')) {
                    targetElement.classList.add('is-visible');
                }
                document.querySelectorAll('.highlight-target').forEach(el => {
                    if (el !== targetElement) el.classList.remove('highlight-target');
                });
                targetElement.classList.add('highlight-target');
                highlightOverlay.classList.add('active');
            }
        } catch (_) {}
    };

    if (window.location.hash) {
        setTimeout(() => {
            highlightTarget(window.location.hash);
        }, 500);
    }
    window.addEventListener('hashchange', () => {
        highlightTarget(window.location.hash);
    });
    document.querySelectorAll('a[href^="#"], a[href*=".html#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href) {
                const hashIndex = href.indexOf('#');
                if (hashIndex !== -1) {
                    const hash = href.substring(hashIndex);
                    const path = href.substring(0, hashIndex);
                    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
                    
                    if (path === '' || path === currentPath) {
                        setTimeout(() => {
                            highlightTarget(hash);
                        }, 150);
                    }
                }
            }
        });
    });

    // Mobile Touch Interactions
    document.querySelectorAll('.btn-fill, .btn-outline, .video-panel, .service-column-card').forEach(el => {
        el.addEventListener('touchstart', () => {}, {passive: true});
    });

});
