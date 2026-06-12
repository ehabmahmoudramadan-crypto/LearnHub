// ============================================
// LearnHub - Courses Page
// ============================================

let filteredCourses = [];

function renderCourses(courses) {
    const container = document.getElementById('courses-container');
    const count = document.getElementById('courses-count');
    const noResults = document.getElementById('no-results');

    if (!container) return;

    if (courses.length === 0) {
        container.innerHTML = '';
        if (noResults) noResults.classList.remove('hidden');
        if (count) count.textContent = '0 courses found';
        return;
    }

    if (noResults) noResults.classList.add('hidden');
    if (count) count.textContent = `${courses.length} course${courses.length > 1 ? 's' : ''} found`;

    container.innerHTML = courses.map(c => DataLoader.renderCourseCard(c)).join('');
}

function filterAndSortCourses() {
    const search = (document.getElementById('search-courses')?.value || '').toLowerCase();
    const category = document.getElementById('filter-category')?.value || '';
    const level = document.getElementById('filter-level')?.value || '';
    const sort = document.getElementById('filter-sort')?.value || 'popular';

    let results = [...DataLoader.courses];

    if (search) {
        results = results.filter(c =>
            c.title.toLowerCase().includes(search) ||
            c.subtitle.toLowerCase().includes(search) ||
            c.tags.some(t => t.toLowerCase().includes(search))
        );
    }

    if (category) {
        results = results.filter(c => c.category === category);
    }

    if (level) {
        results = results.filter(c => c.level === level);
    }

    switch (sort) {
        case 'popular':
            results.sort((a, b) => b.students_count - a.students_count);
            break;
        case 'rating':
            results.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            results.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            break;
        case 'price-low':
            results.sort((a, b) => a.discount_price - b.discount_price);
            break;
        case 'price-high':
            results.sort((a, b) => b.discount_price - a.discount_price);
            break;
    }

    filteredCourses = results;
    renderCourses(results);
}

function resetFilters() {
    document.getElementById('search-courses').value = '';
    document.getElementById('filter-category').value = '';
    document.getElementById('filter-level').value = '';
    document.getElementById('filter-sort').value = 'popular';
    filterAndSortCourses();
}

// URL params
function applyUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category');
    if (category) {
        document.getElementById('filter-category').value = category;
    }
    filterAndSortCourses();
}

// Init on load
document.addEventListener('DOMContentLoaded', async function() {
    // Wait for DataLoader to load
    const check = setInterval(() => {
        if (DataLoader.courses.length > 0) {
            clearInterval(check);
            applyUrlParams();

            ['search-courses', 'filter-category', 'filter-level', 'filter-sort'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.addEventListener('input', filterAndSortCourses);
                if (el && el.tagName === 'SELECT') el.addEventListener('change', filterAndSortCourses);
            });
        }
    }, 100);
});
