document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Footer Year Injection
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Mobile Navigation Toggle (+ menu-open for header center section)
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

    // 3. Navigation Active State (Robust Fix)
    const normalizeToFile = (value) => {
        if (!value) return "";
        let v = value.trim();
      
        // Remove leading ./ or /
        v = v.replace(/^(\.\/|\/)+/, "");
      
        // Strip query/hash
        v = v.split("?")[0].split("#")[0];
      
        // If still empty, treat as index.html
        return v || "index.html";
    };
      
    const currentFile = normalizeToFile(
        window.location.pathname.split("/").pop() || "index.html"
    );
      
    // Select ALL links in nav menu (including Contact button)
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

    // 4. Scroll Fade-in Animation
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
                // Toggle visibility so it reverses when scrolling back up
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

    // 5. Header scroll state: switch to white bg + black text almost immediately
    const headerOverlayEl = document.querySelector('.header-overlay');
    const SCROLL_THRESHOLD = 15;  // Trigger just before the labels hit the header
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
            updateHeaderScroll();  // Initial state (e.g. if page loads scrolled)
        } else {
            // Non-homepage: Header is always in 'scrolled' (solid) state
            headerOverlayEl.classList.add('header-scrolled');
            // Remove the transition on non-homepages so it doesn't animate on load
            headerOverlayEl.style.transition = 'none';
        }
        
        // Remove preload class to avoid conflicts
        document.documentElement.classList.remove('preload-header-scrolled');
    }

    // 6. Hero scroll indicator: scroll to next section on click (account for fixed header)
    const heroScrollBtn = document.querySelector('.hero-scroll-indicator');
    if (heroScrollBtn) {
        heroScrollBtn.addEventListener('click', () => {
            const hero = document.querySelector('.hero-fullscreen');
            const next = hero && hero.nextElementSibling;
            if (next) {
                const header = document.querySelector('.header-overlay');
                const headerHeight = header ? header.getBoundingClientRect().height : 0;
                const top = next.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    }

    // 7. Video Panel Hover & Crossfade Logic (Hero Background)
    const videoPanels = document.querySelectorAll('.video-panel');
    videoPanels.forEach(panel => {
        const videos = panel.querySelectorAll('video');
        if (videos.length === 0) return;

        // Disable loop and setup ended event
        videos.forEach((v, index) => {
            v.loop = false;
            v.pause();
            
            v.addEventListener('ended', () => {
                // Only proceed if this video was active
                if (v.classList.contains('active')) {
                    // Switch to next video
                    v.classList.remove('active');
                    
                    const nextIndex = (index + 1) % videos.length;
                    const nextVideo = videos[nextIndex];
                    
                    nextVideo.currentTime = 0;
                    nextVideo.classList.add('active');
                    
                    // If we are hovering, play the next video automatically
                    if (panel.matches(':hover')) {
                        const playPromise = nextVideo.play();
                        if (playPromise !== undefined) {
                             playPromise.catch(e => console.warn("Autoplay prevented:", e));
                        }
                    }
                }
            });
        });

        panel.addEventListener('mouseenter', () => {
            // Play the currently active video
            const activeVideo = panel.querySelector('video.active');
            if (activeVideo) {
                // If the video has ended (and we just re-entered), it might need a kick or check?
                // If it ended, the 'ended' event should have fired and swapped it.
                // Unless it ended while we were NOT hovering?
                // If we were not hovering, 'ended' fires, checks matches(':hover') -> false.
                // So the next video is active, but paused at 0.
                // So activeVideo.play() will play the NEW video. Correct.
                
                const playPromise = activeVideo.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => { console.warn("Autoplay prevented:", error); });
                }
            }
        });

        panel.addEventListener('mouseleave', () => {
            // Pause the active video to save resources and stop progress
            const activeVideo = panel.querySelector('video.active');
            if (activeVideo) {
                activeVideo.pause();
            }
        });
    });

    // 8. Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            // Security: Check Honeypot
            const gotcha = document.getElementById('gotcha');
            if (gotcha && gotcha.value) {
                return; // Silent fail for bots
            }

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
                    const jsonData = await response.json();
                    let errorMsg = "Submission failed.";
                    if(jsonData.errors) errorMsg = jsonData.errors.map(error => error.message).join(", ");
                    formStatus.innerHTML = `<span style='color: #EF4444;'>${errorMsg}</span>`;
                }
            } catch (error) {
                formStatus.innerHTML = "<span style='color: #EF4444;'>There was a network error. Please try again later.</span>";
            }
        });
    } 
});
