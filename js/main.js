// ============================================
// LearnHub - Main Application
// ============================================

const App = {
    currentPage: '',

    init() {
        this.currentPage = window.location.pathname.split('/').pop() || 'index.html';
        this.setupMobileNav();
        this.setupScrollEffects();
        this.loadSharedData();
    },

    setupMobileNav() {
        const toggle = document.querySelector('.js-nav-toggle');
        const links = document.querySelector('.navbar-links');

        if (toggle && links) {
            toggle.addEventListener('click', function() {
                links.classList.toggle('mobile-show');
                const icon = toggle.querySelector('i');
                if (icon) {
                    icon.classList.toggle('fa-bars');
                    icon.classList.toggle('fa-xmark');
                }
            });

            // Close on link click
            links.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    links.classList.remove('mobile-show');
                    const icon = toggle.querySelector('i');
                    if (icon) {
                        icon.classList.add('fa-bars');
                        icon.classList.remove('fa-xmark');
                    }
                });
            });
        }
    },

    setupScrollEffects() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    navbar.classList.add('navbar-scrolled');
                } else {
                    navbar.classList.remove('navbar-scrolled');
                }
            });
        }
    },

    loadSharedData() {
        // Active nav link
        const navLinks = document.querySelectorAll('.navbar-links a');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === this.currentPage || 
                (this.currentPage === 'index.html' && href === 'index.html') ||
                (this.currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    },

    showToast(message, type = 'info') {
        const container = document.querySelector('.toast-container');
        if (!container) {
            const newContainer = document.createElement('div');
            newContainer.className = 'toast-container';
            document.body.appendChild(newContainer);
        }

        const toastContainer = document.querySelector('.toast-container');
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            info: 'fa-info-circle'
        };

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fa-solid ${icons[type] || icons.info} toast-icon"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close"><i class="fa-solid fa-xmark"></i></button>
        `;

        toastContainer.appendChild(toast);

        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });

        setTimeout(() => {
            if (toast.parentElement) {
                toast.style.opacity = '0';
                toast.style.transition = 'opacity 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }
        }, 4000);
    },

    formatPrice(price) {
        return '$' + price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },

    formatNumber(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    },

    getRatingStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        const empty = 5 - full - half;
        return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
    },

    getLevelBadge(level) {
        const badges = {
            beginner: '<span class="badge badge-success">Beginner</span>',
            intermediate: '<span class="badge badge-accent">Intermediate</span>',
            advanced: '<span class="badge badge-danger">Advanced</span>'
        };
        return badges[level] || badges.beginner;
    },

    getCategoryIcon(category) {
        const icons = {
            'programming': 'fa-code',
            'data-science': 'fa-brain',
            'design': 'fa-paint-brush',
            'cloud': 'fa-cloud',
            'marketing': 'fa-chart-line',
            'business': 'fa-briefcase',
            'languages': 'fa-language'
        };
        return icons[category] || 'fa-book';
    },

    truncate(str, len = 100) {
        if (str.length <= len) return str;
        return str.substring(0, len) + '...';
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
