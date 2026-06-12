// ============================================
// LearnHub - Data Loader & Renderer
// ============================================

const DataLoader = {
    courses: [],
    instructors: [],
    forumPosts: [],

    async loadAll() {
        try {
            const [courses, instructors, forum] = await Promise.all([
                fetch('data/courses.json').then(r => r.json()),
                fetch('data/instructors.json').then(r => r.json()),
                fetch('data/forum.json').then(r => r.json())
            ]);
            this.courses = courses;
            this.instructors = instructors;
            this.forumPosts = forum;
            return true;
        } catch (err) {
            return false;
        }
    },

    getCourse(id) {
        return this.courses.find(c => c.id === id);
    },

    getInstructor(id) {
        return this.instructors.find(i => i.id === id);
    },

    getCoursesByCategory(cat) {
        return cat ? this.courses.filter(c => c.category === cat) : this.courses;
    },

    getCategories() {
        const cats = {};
        this.courses.forEach(c => {
            if (!cats[c.category]) {
                cats[c.category] = { count: 0, name: c.category };
            }
            cats[c.category].count++;
        });
        return Object.values(cats);
    },

    renderCourseCard(course) {
        const instructor = this.getInstructor(course.instructor_id);
        return `
            <div class="card stagger-entry cursor-pointer course-card" onclick="window.location.href='course-details.html?id=${course.id}'">
                <div class="relative">
                    <img src="${course.thumbnail}" alt="${course.title}" class="w-full h-48 object-cover" loading="lazy">
                    <div class="absolute top-3 right-3">${App.getLevelBadge(course.level)}</div>
                    ${course.discount_price < course.price ? `
                    <div class="absolute top-3 left-3 badge badge-danger">
                        ${Math.round((1 - course.discount_price / course.price) * 100)}% OFF
                    </div>` : ''}
                </div>
                <div class="p-5">
                    <div class="flex items-center gap-2 text-xs text-gray-500 mb-2">
                        <span class="badge badge-primary"><i class="fa-solid ${App.getCategoryIcon(course.category)}"></i> ${course.category}</span>
                        <span>${course.duration_hours}h</span>
                    </div>
                    <h3 class="font-bold text-base mb-2 line-clamp-2">${course.title}</h3>
                    <p class="text-sm text-gray-400 mb-3 line-clamp-2">${App.truncate(course.subtitle, 80)}</p>
                    <div class="flex items-center gap-2 mb-3">
                        <img src="${instructor?.avatar}" alt="${instructor?.name}" class="w-6 h-6 rounded-full object-cover">
                        <span class="text-xs text-gray-400">${instructor?.name}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-1">
                            <span class="text-accent text-sm">${App.getRatingStars(course.rating)}</span>
                            <span class="text-xs text-gray-500">(${App.formatNumber(course.reviews_count)})</span>
                        </div>
                        <div class="text-right">
                            ${course.discount_price < course.price ? `
                            <span class="text-sm text-gray-500 line-through">${App.formatPrice(course.price)}</span>
                            ` : ''}
                            <span class="text-lg font-bold text-primary-light">${App.formatPrice(course.discount_price)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', async function() {
    await DataLoader.loadAll();

    // Featured Courses on Homepage
    const coursesGrid = document.getElementById('courses-grid');
    if (coursesGrid) {
        const featured = DataLoader.courses.filter(c => c.featured).slice(0, 6);
        coursesGrid.innerHTML = featured.map(c => DataLoader.renderCourseCard(c)).join('');
    }

    // Categories
    const categoriesGrid = document.getElementById('categories-grid');
    if (categoriesGrid) {
        const icons = {
            'programming': ['fa-code', 'Programming', '#6366f1'],
            'data-science': ['fa-brain', 'Data Science', '#06b6d4'],
            'design': ['fa-paint-brush', 'Design', '#f59e0b'],
            'cloud': ['fa-cloud', 'Cloud & DevOps', '#10b981'],
            'marketing': ['fa-chart-line', 'Marketing', '#ef4444'],
            'business': ['fa-briefcase', 'Business', '#8b5cf6'],
            'languages': ['fa-language', 'Languages', '#ec4899']
        };
        const cats = DataLoader.getCategories();
        categoriesGrid.innerHTML = cats.map(c => {
            const [icon, label, color] = icons[c.name] || ['fa-book', c.name, '#6366f1'];
            return `
                <a href="courses.html?category=${c.name}" class="card p-6 text-center hover:border-primary/40 group stagger-entry">
                    <div class="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 transition-all group-hover:scale-110" style="background: ${color}20; color: ${color};">
                        <i class="fa-solid ${icon} text-2xl"></i>
                    </div>
                    <h4 class="font-bold text-sm">${label}</h4>
                    <p class="text-xs text-gray-500 mt-1">${c.count} courses</p>
                </a>
            `;
        }).join('');
    }

    // Testimonials
    const testimonialsGrid = document.getElementById('testimonials-grid');
    if (testimonialsGrid) {
        const testimonials = [
            { name: 'Sarah M.', role: 'Web Developer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop', text: 'The Web Development Bootcamp completely changed my career. I went from zero coding experience to landing a job as a junior developer in just 4 months!' },
            { name: 'James K.', role: 'Data Analyst', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop', text: 'The Data Science Masterclass is hands down the best online course I\'ve ever taken. The projects are real-world and the instructor explains complex topics brilliantly.' },
            { name: 'Aisha R.', role: 'UI/UX Designer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', text: 'LearnHub\'s UI/UX course helped me build a stunning portfolio. I landed my dream design job at a top tech company within weeks of completing the course!' }
        ];
        testimonialsGrid.innerHTML = testimonials.map(t => `
            <div class="card p-8 stagger-entry">
                <div class="flex items-center gap-1 mb-4 text-accent">
                    <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                </div>
                <p class="text-gray-300 text-sm leading-relaxed mb-6">"${t.text}"</p>
                <div class="flex items-center gap-3">
                    <img src="${t.avatar}" alt="${t.name}" class="w-10 h-10 rounded-full object-cover">
                    <div>
                        <div class="font-semibold text-sm">${t.name}</div>
                        <div class="text-xs text-gray-500">${t.role}</div>
                    </div>
                </div>
            </div>
        `).join('');
    }
});
