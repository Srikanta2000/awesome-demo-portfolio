/**
 * Main Application Logic
 * Handles navigation, scrolling, task tracker, projects, animations, and interactions
 */

(function() {
    'use strict';

    // ==========================================
    // NAVIGATION
    // ==========================================
    function initNavigation() {
        const nav = document.querySelector('.navbar');
        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links');
        const links = document.querySelectorAll('.nav-link');

        // Scroll effect for navbar
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            nav.classList.toggle('scrolled', currentScroll > 50);
            lastScroll = currentScroll;
        }, { passive: true });

        // Mobile menu toggle
        navToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            navToggle.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close mobile menu on link click
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Active section highlighting
        const sections = document.querySelectorAll('section[id]');
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    links.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => observer.observe(section));
    }

    // ==========================================
    // TYPING EFFECT
    // ==========================================
    function initTypingEffect() {
        const element = document.getElementById('typingText');
        if (!element) return;

        const phrases = [
            'Full-Stack Developer',
            'UI/UX Enthusiast',
            'Open Source Contributor',
            'Cloud Architect',
            'AI Explorer',
            'Creative Coder',
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 80;

        function type() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                element.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40;
            } else {
                element.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 300; // Pause before next word
            }

            setTimeout(type, typeSpeed);
        }

        // Start after a short delay
        setTimeout(type, 500);
    }

    // ==========================================
    // ANIMATED COUNTERS
    // ==========================================
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, target);
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }

    function animateCounter(element, target) {
        let current = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        function update() {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                return;
            }
            element.textContent = Math.floor(current);
            requestAnimationFrame(update);
        }

        update();
    }

    // ==========================================
    // SKILL BARS ANIMATION
    // ==========================================
    function initSkillBars() {
        const bars = document.querySelectorAll('.skill-progress');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                    bar.classList.add('animate');
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.3 });

        bars.forEach(bar => observer.observe(bar));
    }

    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================
    function initScrollReveal() {
        const elements = document.querySelectorAll(
            '.widget, .skill-category, .project-card, .contact-info, .contact-form, .task-tracker-widget'
        );

        // Add reveal class
        elements.forEach(el => el.classList.add('reveal'));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => observer.observe(el));
    }

    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================
    function initBackToTop() {
        const btn = document.getElementById('backToTop');

        window.addEventListener('scroll', () => {
            btn.classList.toggle('visible', window.pageYOffset > 500);
        }, { passive: true });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // PROJECTS
    // ==========================================
    function initProjects() {
        const grid = document.getElementById('projectsGrid');
        const filterBtns = document.querySelectorAll('.filter-btn');

        const projects = [
            {
                title: 'Neural Network Visualizer',
                desc: 'Interactive visualization of neural network architectures with real-time training metrics.',
                tags: ['AI', 'D3.js', 'Python'],
                category: 'ai',
                gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
                icon: '🧠'
            },
            {
                title: 'E-Commerce Platform',
                desc: 'Full-stack e-commerce solution with payment processing, inventory management, and analytics.',
                tags: ['React', 'Node.js', 'MongoDB'],
                category: 'web',
                gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
                icon: '🛒'
            },
            {
                title: 'Real-Time Chat App',
                desc: 'WebSocket-based chat application with rooms, file sharing, and end-to-end encryption.',
                tags: ['Socket.io', 'Express', 'Redis'],
                category: 'web',
                gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
                icon: '💬'
            },
            {
                title: 'DevOps Dashboard',
                desc: 'Unified monitoring dashboard for CI/CD pipelines, server metrics, and deployment tracking.',
                tags: ['Grafana', 'Docker', 'K8s'],
                category: 'tools',
                gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)',
                icon: '📊'
            },
            {
                title: 'Image Recognition API',
                desc: 'Machine learning powered API for image classification, object detection, and facial recognition.',
                tags: ['TensorFlow', 'FastAPI', 'AWS'],
                category: 'ai',
                gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
                icon: '👁️'
            },
            {
                title: 'CLI Task Manager',
                desc: 'Beautiful command-line task manager with project organization, priorities, and time tracking.',
                tags: ['Rust', 'TUI', 'SQLite'],
                category: 'tools',
                gradient: 'linear-gradient(135deg, #a8edea, #fed6e3)',
                icon: '⚙️'
            },
        ];

        // Render projects
        grid.innerHTML = projects.map((p, i) => `
            <article class="project-card" data-category="${p.category}" style="animation-delay: ${i * 0.1}s">
                <div class="project-image" style="background: ${p.gradient};">
                    <div class="project-overlay">
                        <button class="project-overlay-btn" aria-label="View ${p.title}">View Project →</button>
                    </div>
                    <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:4rem;z-index:1;">${p.icon}</div>
                </div>
                <div class="project-content">
                    <div class="project-tags">
                        ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
                    </div>
                    <h3 class="project-title">${p.title}</h3>
                    <p class="project-desc">${p.desc}</p>
                </div>
            </article>
        `).join('');

        // Filter functionality
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');
                const cards = grid.querySelectorAll('.project-card');

                cards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    const shouldShow = filter === 'all' || category === filter;
                    card.classList.toggle('hidden', !shouldShow);

                    if (shouldShow) {
                        card.style.animation = 'none';
                        card.offsetHeight; // Trigger reflow
                        card.style.animation = 'fadeIn 0.5s ease forwards';
                    }
                });
            });
        });
    }

    // ==========================================
    // TASK TRACKER
    // ==========================================
    function initTaskTracker() {
        const taskInput = document.getElementById('taskInput');
        const taskPriority = document.getElementById('taskPriority');
        const addTaskBtn = document.getElementById('addTaskBtn');
        const taskList = document.getElementById('taskList');
        const taskCount = document.getElementById('taskCount');
        const taskCompleted = document.getElementById('taskCompleted');
        const clearCompletedBtn = document.getElementById('clearCompletedBtn');
        const filterBtns = document.querySelectorAll('.task-filter-btn');

        let tasks = JSON.parse(localStorage.getItem('demoTasks') || '[]');
        let currentFilter = 'all';

        function saveTasks() {
            localStorage.setItem('demoTasks', JSON.stringify(tasks));
        }

        function updateCounts() {
            const active = tasks.filter(t => !t.completed).length;
            const completed = tasks.filter(t => t.completed).length;
            taskCount.textContent = `${active} active`;
            taskCompleted.textContent = `${completed} completed`;
        }

        function renderTasks() {
            let filtered = tasks;
            if (currentFilter === 'active') {
                filtered = tasks.filter(t => !t.completed);
            } else if (currentFilter === 'completed') {
                filtered = tasks.filter(t => t.completed);
            }

            if (filtered.length === 0) {
                taskList.innerHTML = `
                    <li class="task-item" style="justify-content:center;color:var(--text-muted);">
                        No tasks here yet. Add one above! ✨
                    </li>
                `;
                updateCounts();
                return;
            }

            taskList.innerHTML = filtered.map(task => `
                <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                         role="checkbox" 
                         aria-checked="${task.completed}"
                         tabindex="0"
                         data-action="toggle"></div>
                    <span class="task-text">${escapeHtml(task.text)}</span>
                    <span class="task-priority priority-${task.priority}">${task.priority}</span>
                    <button class="task-delete" data-action="delete" aria-label="Delete task">✕</button>
                </li>
            `).join('');

            updateCounts();
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        function addTask() {
            const text = taskInput.value.trim();
            if (!text) return;

            const task = {
                id: Date.now().toString(),
                text: text,
                priority: taskPriority.value,
                completed: false,
                createdAt: new Date().toISOString()
            };

            tasks.unshift(task);
            saveTasks();
            renderTasks();
            taskInput.value = '';
            taskInput.focus();
        }

        function toggleTask(id) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
            }
        }

        function deleteTask(id) {
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
            renderTasks();
        }

        // Event Listeners
        addTaskBtn.addEventListener('click', addTask);

        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addTask();
        });

        clearCompletedBtn.addEventListener('click', () => {
            tasks = tasks.filter(t => !t.completed);
            saveTasks();
            renderTasks();
        });

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.getAttribute('data-task-filter');
                renderTasks();
            });
        });

        taskList.addEventListener('click', (e) => {
            const action = e.target.getAttribute('data-action');
            if (!action) return;

            const taskItem = e.target.closest('.task-item');
            if (!taskItem) return;

            const id = taskItem.getAttribute('data-id');

            if (action === 'toggle') toggleTask(id);
            if (action === 'delete') deleteTask(id);
        });

        // Keyboard support for checkboxes
        taskList.addEventListener('keydown', (e) => {
            if (e.target.getAttribute('role') === 'checkbox' && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                const taskItem = e.target.closest('.task-item');
                if (taskItem) toggleTask(taskItem.getAttribute('data-id'));
            }
        });

        // Add some sample tasks if empty
        if (tasks.length === 0) {
            tasks = [
                { id: '1', text: 'Review pull request #42', priority: 'high', completed: false, createdAt: new Date().toISOString() },
                { id: '2', text: 'Update portfolio website', priority: 'medium', completed: false, createdAt: new Date().toISOString() },
                { id: '3', text: 'Deploy new API endpoint', priority: 'high', completed: true, createdAt: new Date().toISOString() },
                { id: '4', text: 'Write unit tests', priority: 'low', completed: false, createdAt: new Date().toISOString() },
                { id: '5', text: 'Optimize database queries', priority: 'medium', completed: false, createdAt: new Date().toISOString() },
            ];
            saveTasks();
        }

        renderTasks();
    }

    // ==========================================
    // CONTACT FORM
    // ==========================================
    function initContactForm() {
        const form = document.getElementById('contactForm');
        const status = document.getElementById('formStatus');

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !email || !subject || !message) {
                status.textContent = '⚠️ Please fill in all fields.';
                status.className = 'form-status error';
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                status.textContent = '⚠️ Please enter a valid email address.';
                status.className = 'form-status error';
                return;
            }

            // Simulate submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... ⏳';
            submitBtn.disabled = true;

            setTimeout(() => {
                status.textContent = '✅ Message sent successfully! I\'ll get back to you soon.';
                status.className = 'form-status success';
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Clear status after 5 seconds
                setTimeout(() => {
                    status.className = 'form-status';
                    status.textContent = '';
                }, 5000);
            }, 1500);
        });
    }

    // ==========================================
    // FOOTER YEAR
    // ==========================================
    function initFooter() {
        const yearEl = document.getElementById('footerYear');
        if (yearEl) {
            yearEl.textContent = new Date().getFullYear();
        }
    }

    // ==========================================
    // INITIALIZE EVERYTHING
    // ==========================================
    function init() {
        initNavigation();
        initTypingEffect();
        initCounters();
        initSkillBars();
        initScrollReveal();
        initBackToTop();
        initProjects();
        initTaskTracker();
        initContactForm();
        initFooter();
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
