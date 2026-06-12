// ============================================
// LearnHub - Authentication System
// ============================================

const Auth = {
    USERS_KEY: 'learnhub_users',
    CURRENT_USER_KEY: 'learnhub_current_user',

    init() {
        if (!localStorage.getItem(this.USERS_KEY)) {
            const defaultUsers = [
                {
                    id: 1,
                    name: 'Admin User',
                    email: 'admin@learnhub.com',
                    password: 'admin123',
                    role: 'admin',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
                    enrolled_courses: [],
                    created_at: '2026-01-01'
                },
                {
                    id: 2,
                    name: 'John Student',
                    email: 'student@learnhub.com',
                    password: 'student123',
                    role: 'student',
                    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop',
                    enrolled_courses: [1, 2],
                    created_at: '2026-02-15'
                }
            ];
            localStorage.setItem(this.USERS_KEY, JSON.stringify(defaultUsers));
        }
    },

    getUsers() {
        return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
    },

    saveUsers(users) {
        localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    },

    getCurrentUser() {
        const data = localStorage.getItem(this.CURRENT_USER_KEY);
        if (!data) return null;
        try {
            const user = JSON.parse(data);
            const fresh = this.getUsers().find(u => u.id === user.id);
            return fresh || user;
        } catch {
            return null;
        }
    },

    isLoggedIn() {
        return !!this.getCurrentUser();
    },

    register(name, email, password, role = 'student') {
        const users = this.getUsers();
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already registered.' };
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            role,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff&size=200`,
            enrolled_courses: [],
            created_at: new Date().toISOString().split('T')[0]
        };

        users.push(newUser);
        this.saveUsers(users);

        const { password: _, ...safeUser } = newUser;
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(safeUser));

        return { success: true, user: safeUser };
    },

    login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            return { success: false, message: 'Invalid email or password.' };
        }

        const { password: _, ...safeUser } = user;
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(safeUser));

        return { success: true, user: safeUser };
    },

    logout() {
        localStorage.removeItem(this.CURRENT_USER_KEY);
        window.location.href = 'login.html';
    },

    updateProfile(updates) {
        const current = this.getCurrentUser();
        if (!current) return { success: false, message: 'Not logged in.' };

        const users = this.getUsers();
        const index = users.findIndex(u => u.id === current.id);
        if (index === -1) return { success: false, message: 'User not found.' };

        Object.assign(users[index], updates);
        this.saveUsers(users);

        const { password: _, ...safeUser } = users[index];
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(safeUser));

        return { success: true, user: safeUser };
    },

    enrollCourse(courseId) {
        const current = this.getCurrentUser();
        if (!current) return { success: false, message: 'Please login first.' };

        if (current.enrolled_courses.includes(courseId)) {
            return { success: false, message: 'Already enrolled in this course.' };
        }

        const users = this.getUsers();
        const index = users.findIndex(u => u.id === current.id);
        users[index].enrolled_courses.push(courseId);
        this.saveUsers(users);

        current.enrolled_courses.push(courseId);
        const { password: _, ...safeUser } = users[index];
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(safeUser));

        return { success: true, message: 'Successfully enrolled!' };
    },

    isEnrolled(courseId) {
        const user = this.getCurrentUser();
        return user && user.enrolled_courses.includes(courseId);
    }
};

// Initialize auth system
Auth.init();

// Update UI based on auth state
document.addEventListener('DOMContentLoaded', function() {
    const user = Auth.getCurrentUser();

    const loginBtn = document.querySelector('.js-login-btn');
    const userMenu = document.querySelector('.js-user-menu');
    const userName = document.querySelector('.js-user-name');
    const userAvatar = document.querySelector('.js-user-avatar');
    const userDropdown = document.querySelector('.js-user-dropdown');
    const logoutBtn = document.querySelector('.js-logout-btn');

    if (user) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (userMenu) userMenu.style.display = 'flex';
        if (userName) userName.textContent = user.name;
        if (userAvatar) {
            userAvatar.src = user.avatar;
            userAvatar.alt = user.name;
        }

        if (userMenu) {
            userMenu.addEventListener('click', function(e) {
                e.stopPropagation();
                if (userDropdown) userDropdown.classList.toggle('show');
            });
        }

        document.addEventListener('click', function() {
            if (userDropdown) userDropdown.classList.remove('show');
        });
    } else {
        if (loginBtn) loginBtn.style.display = 'flex';
        if (userMenu) userMenu.style.display = 'none';
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            Auth.logout();
        });
    }
});
