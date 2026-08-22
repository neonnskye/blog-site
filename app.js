document.addEventListener('DOMContentLoaded', function () {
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
