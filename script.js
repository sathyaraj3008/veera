// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Scroll progress indicator
window.addEventListener('scroll', () => {
	const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
	const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
	const scrolled = (winScroll / height) * 100;
	document.documentElement.style.setProperty('--scroll-progress', `${scrolled}%`);
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
	mobileMenuBtn.addEventListener('click', () => {
		mobileMenu.classList.toggle('hidden');
	});
	
	// Close mobile menu when clicking a link
	const mobileLinks = mobileMenu.querySelectorAll('a');
	mobileLinks.forEach(link => {
		link.addEventListener('click', () => {
			mobileMenu.classList.add('hidden');
		});
	});
}

// Active menu indicator
function updateActiveMenu() {
	const sections = document.querySelectorAll('section');
	const menuItems = document.querySelectorAll('.menu-item');
	const scrollPosition = window.scrollY + 100;
	
	let currentSection = 'home';
	
	sections.forEach(section => {
		const sectionTop = section.offsetTop;
		const sectionHeight = section.clientHeight;
		const sectionId = section.getAttribute('id');
		
		if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
			currentSection = sectionId;
		}
	});
	
	// Update menu items
	const isDarkTheme = document.documentElement.classList.contains('dark');
	menuItems.forEach(item => {
		const href = item.getAttribute('href').substring(1);
		if (href === currentSection) {
			item.classList.add('active');
			item.classList.remove('text-[#424245]', 'text-white');
			item.classList.add('text-primary');
		} else {
			item.classList.remove('active');
			item.classList.remove('text-primary');
			// Use white for dark theme, dark gray for light theme
			if (isDarkTheme) {
				item.classList.remove('text-[#424245]');
				item.classList.add('text-white');
			} else {
				item.classList.remove('text-white');
				item.classList.add('text-[#424245]');
			}
		}
	});
	
	// Update section highlights
	sections.forEach(section => {
		const sectionId = section.getAttribute('id');
		if (sectionId === currentSection) {
			section.classList.add('active');
		} else {
			section.classList.remove('active');
		}
	});
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault();
		
		const targetId = this.getAttribute('href');
		if (targetId === '#') return;
		
		const targetElement = document.querySelector(targetId);
		if (targetElement) {
			window.scrollTo({
				top: targetElement.offsetTop - 80,
				behavior: 'smooth'
			});
		}
	});
});

// Service accordion functionality
function toggleAccordion(button) {
	const accordion = button.closest('.service-accordion');
	const content = accordion.querySelector('.service-content');
	const icon = button.querySelector('.material-symbols-outlined');
	
	// Toggle open class
	accordion.classList.toggle('open');
	
	// Rotate icon
	if (accordion.classList.contains('open')) {
		icon.style.transform = 'rotate(180deg)';
		// Scroll to ensure content is visible
		setTimeout(() => {
			accordion.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		}, 300);
	} else {
		icon.style.transform = 'rotate(0deg)';
	}
}

// Animate timeline items on scroll
function animateTimelineItems() {
	const timelineItems = document.querySelectorAll('.timeline-item');
	
	timelineItems.forEach((item, index) => {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					setTimeout(() => {
						entry.target.classList.add('visible');
					}, index * 300);
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.3 });
		
		observer.observe(item);
	});
}

// Particle system
function createParticles() {
	const particlesContainer = document.getElementById('particles');
	if (!particlesContainer) return;
	
	const particleCount = 30;
	
	for (let i = 0; i < particleCount; i++) {
		const particle = document.createElement('div');
		particle.className = 'particle';
		
		// Random properties
		const size = Math.random() * 4 + 1;
		const posX = Math.random() * 100;
		const posY = Math.random() * 100;
		const duration = Math.random() * 20 + 10;
		const delay = Math.random() * 5;
		
		particle.style.width = `${size}px`;
		particle.style.height = `${size}px`;
		particle.style.left = `${posX}%`;
		particle.style.top = `${posY}%`;
		particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
		
		particlesContainer.appendChild(particle);
	}
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
	createParticles();
	animateTimelineItems();
	updateActiveMenu();
	
	// Update active menu on scroll
	window.addEventListener('scroll', updateActiveMenu);
	
	// Initialize GSAP animations
	gsap.utils.toArray('.animate-on-scroll').forEach(element => {
		gsap.from(element, {
			opacity: 0,
			y: 50,
			duration: 1,
			scrollTrigger: {
				trigger: element,
				start: "top 80%",
				end: "bottom 20%",
				toggleActions: "play none none reverse"
			}
		});
	});
	
	// Animate progress bars on scroll
	gsap.utils.toArray('.animate-progress-fill').forEach(bar => {
		ScrollTrigger.create({
			trigger: bar,
			start: "top 90%",
			onEnter: () => {
				bar.style.animationPlayState = 'running';
			}
		});
	});
});