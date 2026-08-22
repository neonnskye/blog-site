document.addEventListener('DOMContentLoaded', function () {
    const authForm = document.getElementById('auth-form');
    const emailInput = authForm?.querySelector('input[name="email"]');
    const signupFormBtn = document.getElementById('btn-signup');
    const loginFormBtn = document.getElementById('btn-login');

    const navSignup = document.getElementById('nav-signup');
    if (navSignup && authForm) {
        navSignup.addEventListener('click', function () {
            authForm.style.display = 'flex';
            if (emailInput) emailInput.style.display = '';
            if (signupFormBtn) signupFormBtn.style.display = '';
            if (loginFormBtn) loginFormBtn.style.display = 'none';
        });
    }

    const navLogin = document.getElementById('nav-login');
    if (navLogin && authForm) {
        navLogin.addEventListener('click', function () {
            authForm.style.display = 'flex';
            if (emailInput) emailInput.style.display = 'none';
            if (signupFormBtn) signupFormBtn.style.display = 'none';
            if (loginFormBtn) loginFormBtn.style.display = '';
        });
    }

    document.addEventListener('click', function (e) {
        if (!authForm || authForm.style.display === 'none') return;
        if (authForm.contains(e.target)) return;
        if (e.target === navSignup || e.target === navLogin) return;
        const inputs = authForm.querySelectorAll('input');
        let hasValue = false;
        inputs.forEach(function (input) {
            if (input.value.trim() !== '') hasValue = true;
        });
        if (hasValue) return;
        authForm.style.display = 'none';
    });

    const signupBtn = document.getElementById('btn-signup');
    if (!signupBtn) return;

    signupBtn.addEventListener('click', function (e) {
        e.preventDefault();

        const form = signupBtn.closest('form');
        const email = form.querySelector('input[name="email"]').value.trim();
        const username = form.querySelector('input[name="username"]').value.trim();
        const password = form.querySelector('input[name="password"]').value;

        if (!email || !username || !password) {
            alert('Please fill in all fields.');
            return;
        }

        fetch('signup.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ email, username, password })
        })
            .then(r => r.json())
            .then(data => {
                if (!data.success) {
                    alert(data.message);
                    return;
                }
                form.reset();
                location.reload();
            })
            .catch(() => alert('Something went wrong. Please try again.'));
    });

    const loginBtn = document.getElementById('btn-login');
    if (!loginBtn) return;

    loginBtn.addEventListener('click', function (e) {
        e.preventDefault();

        const form = loginBtn.closest('form');
        const username = form.querySelector('input[name="username"]').value.trim();
        const password = form.querySelector('input[name="password"]').value;

        if (!username || !password) {
            alert('Please enter username and password.');
            return;
        }

        fetch('login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ username, password })
        })
            .then(r => r.json())
            .then(data => {
                if (!data.success) {
                    alert(data.message);
                    return;
                }
                form.reset();
                location.reload();
            })
            .catch(() => alert('Something went wrong. Please try again.'));
    });

    const blogForm = document.getElementById('blog-form');
    const navCreate = document.getElementById('nav-create');
    if (navCreate) {
        navCreate.addEventListener('click', function () {
            const isLoggedIn = !!document.getElementById('nav-logout');
            if (!isLoggedIn) {
                alert('Please log in or sign up to create posts.');
                return;
            }
            if (blogForm) blogForm.style.display = 'flex';
        });
    }

    document.addEventListener('click', function (e) {
        if (!blogForm || blogForm.style.display === 'none' || blogForm.style.display === '') return;
        if (blogForm.contains(e.target)) return;
        if (e.target === navCreate) return;
        const inputs = blogForm.querySelectorAll('input, textarea');
        let hasValue = false;
        inputs.forEach(function (input) {
            if (input.value.trim() !== '') hasValue = true;
        });
        if (hasValue) return;
        blogForm.style.display = 'none';
    });

    const logoutBtn = document.getElementById('nav-logout');
    if (!logoutBtn) return;

    logoutBtn.addEventListener('click', function () {
        fetch('logout.php', { method: 'POST' })
            .then(r => r.json())
            .then(data => {
                if (!data.success) {
                    alert(data.message);
                    return;
                }
                location.reload();
            })
            .catch(() => alert('Something went wrong. Please try again.'));
    });
});
