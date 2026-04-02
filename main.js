// Custom JavaScript for Bonalema Tattoo

document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuBtn = document.querySelector('button[aria-label="Abrir menú"]');
    const mobileMenu = document.createElement('div');
    const navLinks = document.querySelector('nav ul').cloneNode(true);
    
    // Setup mobile menu container
    mobileMenu.className = 'fixed top-20 left-0 w-full bg-[#0A0A0A]/95 backdrop-blur-md shadow-lg border-t border-[#C9A961]/20 transform -translate-y-full opacity-0 transition-all duration-300 z-40 flex flex-col items-center py-6 hidden md:hidden';
    
    // Style cloned links for mobile
    navLinks.className = 'flex flex-col items-center gap-6';
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.className = 'text-white/80 hover:text-[#C9A961] text-lg font-medium tracking-wider uppercase transition-colors duration-300';
        link.addEventListener('click', () => toggleMenu(false));
    });
    
    mobileMenu.appendChild(navLinks);
    document.body.appendChild(mobileMenu);

    let isMenuOpen = false;

    function toggleMenu(forceState) {
        isMenuOpen = forceState !== undefined ? forceState : !isMenuOpen;
        
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            // Small delay to allow display:block to apply before transition
            setTimeout(() => {
                mobileMenu.classList.remove('-translate-y-full', 'opacity-0');
            }, 10);
            menuBtn.innerHTML = '<i class="text-2xl ri-close-line"></i>';
        } else {
            mobileMenu.classList.add('-translate-y-full', 'opacity-0');
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 300);
            menuBtn.innerHTML = '<i class="text-2xl ri-menu-line"></i>';
        }
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', () => toggleMenu());
    }

    // Contact form logic
    const contactForms = document.querySelectorAll('#contact-form');
    contactForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            const originalBg = [...submitBtn.classList].find(c => c.startsWith('bg-')) || 'bg-[#C9A961]';
            const originalHover = [...submitBtn.classList].find(c => c.startsWith('hover:bg-')) || 'hover:bg-[#b8943f]';
            const originalTextCol = [...submitBtn.classList].find(c => c.startsWith('text-')) || 'text-black';

            // Loading state
            submitBtn.disabled = true;
            submitBtn.innerText = 'ENVIANDO...';
            submitBtn.classList.add('opacity-60', 'cursor-not-allowed');

            // Simulate network request
            setTimeout(() => {
                // Success state
                submitBtn.innerText = '¡ENVIADO!';
                submitBtn.classList.remove(originalBg, originalHover, originalTextCol);
                submitBtn.classList.add('bg-green-600', 'text-white', 'hover:bg-green-700');
                
                // Optional message element
                const successMsg = document.createElement('div');
                successMsg.className = 'mt-4 text-center text-sm text-green-500 font-medium tracking-wider';
                successMsg.innerHTML = '<i class="ri-check-line mr-2"></i>¡Recibido con éxito!';
                
                // Clear any old message
                const oldMsg = form.querySelector('.success-msg');
                if (oldMsg) oldMsg.remove();
                
                successMsg.classList.add('success-msg');
                form.appendChild(successMsg);

                // Reset form
                form.reset();

                // Reset button after 4 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                    submitBtn.classList.remove('opacity-60', 'cursor-not-allowed', 'bg-green-600', 'text-white', 'hover:bg-green-700');
                    submitBtn.classList.add(originalBg, originalHover, originalTextCol);
                    successMsg.remove();
                }, 4000);

            }, 1000);
        });
    });

    // Portfolio Filters
    const filterButtons = document.querySelectorAll('#portafolio .gap-3.mb-10 button');
    const portfolioItems = document.querySelectorAll('#portafolio .break-inside-avoid');

    if (filterButtons.length > 0 && portfolioItems.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active classes
                filterButtons.forEach(b => {
                    b.className = "px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap border border-white/20 text-white/60 hover:border-[#C9A961] hover:text-[#C9A961]";
                });
                // Add active class to clicked
                btn.className = "px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer whitespace-nowrap bg-[#C9A961] text-black";
                
                const filter = btn.innerText.trim().toUpperCase();
                
                portfolioItems.forEach(item => {
                    if (filter === 'TODOS' || item.innerText.toUpperCase().includes(filter)) {
                        item.style.display = '';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Testimonial Slider
    const testimonials = [
        {
            name: "María González",
            type: "Realismo",
            text: "Increíble experiencia desde el primer momento. Bonalema capturó exactamente lo que quería: el retrato de mi abuela con un nivel de detalle que me dejó sin palabras. El estudio es limpio, profesional y la atención es de primera. Sin duda el mejor tatuador que he conocido.",
            image: "./assets/images/12.webp"
        },
        {
            name: "Carlos Ruiz",
            type: "Blackwork",
            text: "El diseño que me preparó superó por completo mis expectativas. Las líneas son súper precisas y el contraste brutal. El ambiente en el estudio te hace sentir muy cómodo durante toda la sesión.",
            image: "./assets/images/14.webp"
        },
        {
            name: "Laura Martínez",
            type: "Tradicional",
            text: "Quería una rosa clásica y los colores han quedado súper vivos y sólidos. La curación fue rapidísima porque tatúa con mucho respeto por la piel. Era mi primer tatuaje y volveré seguro.",
            image: "./assets/images/16.webp"
        },
        {
            name: "David Soto",
            type: "Neotradicional",
            text: "Llevaba años buscando alguien que entendiera mi concepto para una manga neotradicional. Bonalema fue súper paciente en las consultas y el resultado es una obra de arte. Un 10/10.",
            image: "./assets/images/18.webp"
        }
    ];

    const prevBtn = document.querySelector('#testimonios .ri-arrow-left-line')?.parentElement;
    const nextBtn = document.querySelector('#testimonios .ri-arrow-right-line')?.parentElement;
    
    if (prevBtn && nextBtn) {
        let currentIdx = 0;
        
        const nameEl = document.querySelector('#testimonios blockquote').nextElementSibling.querySelector('.font-bold');
        const typeEl = document.querySelector('#testimonios blockquote').nextElementSibling.querySelector('.tracking-wider');
        const textEl = document.querySelector('#testimonios blockquote p');
        const avatarEl = document.querySelector('#testimonios blockquote').nextElementSibling.querySelector('img');
        const mainImgEl = document.querySelector('#testimonios .aspect-square img');
        const mainTypeEl = document.querySelector('#testimonios .aspect-square').nextElementSibling;
        const countSpan = nextBtn.nextElementSibling;
        
        // Grab the initial image from HTML so the first testimonial retains its intended image
        if (avatarEl && avatarEl.getAttribute('src')) {
           testimonials[0].image = avatarEl.getAttribute('src');
        }

        function updateTestimonial(idx) {
            const data = testimonials[idx];
            if (nameEl) nameEl.innerText = data.name;
            if (typeEl) typeEl.innerText = data.type;
            if (textEl) textEl.innerText = data.text;
            if (avatarEl) avatarEl.src = data.image;
            if (mainImgEl) mainImgEl.src = data.image;
            if (mainTypeEl) mainTypeEl.innerText = data.type;
            if (countSpan) countSpan.innerText = `${idx + 1} / ${testimonials.length}`;
        }
        
        prevBtn.addEventListener('click', () => {
            currentIdx = (currentIdx - 1 + testimonials.length) % testimonials.length;
            updateTestimonial(currentIdx);
        });
        
        nextBtn.addEventListener('click', () => {
            currentIdx = (currentIdx + 1) % testimonials.length;
            updateTestimonial(currentIdx);
        });
        
        updateTestimonial(0);
    }
});

