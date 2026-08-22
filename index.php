<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>yet another blog</title>
    <link rel="stylesheet" href="style.css">
    <link rel="icon" href="favicon.png">
</head>

<body class="bg-lavender-mist min-h-screen flex flex-col">
    <header class="flex justify-between text-deep-lilac py-4 px-8">
        <div class="font-playfair text-2xl font-bold">
            <h1 id="nav-home" class="cursor-pointer">yet another blog</h1>
        </div>
        <div class="relative">
            <div class="font-pt-sans flex gap-4 text-md">
                <button id="nav-create" class="btn-nav">create</button>
                <?php if (!isset($_COOKIE['user_id'])): ?>
                    <button id="nav-login" class="btn-nav">login</button>
                    <button id="nav-signup" class="btn-nav">sign up</button>
                <?php else: ?>
                    <button id="nav-profile" class="btn-nav" data-user-id="<?= htmlspecialchars($_COOKIE['user_id']) ?>"><?= htmlspecialchars($_COOKIE['username']) ?></button>
                    <button id="nav-logout" class="btn-nav">logout</button>
                <?php endif; ?>
            </div>
            <form id="auth-form" action="#" style="display:none" class="font-pt-sans text-deep-lilac text-md flex flex-col gap-2 absolute top-full right-0 w-64 p-4 z-10 bg-lavender-mist border border-thistle">
                <input type="email" name="email" placeholder="email" class="input-field" required>
                <input type="text" name="username" placeholder="username" class="input-field" required>
                <input type="password" name="password" placeholder="password" class="input-field" required>
                <button id="btn-signup" type="button" class="btn-primary">sign up</button>
                <button id="btn-login" type="button" class="btn-primary">login</button>
            </form>
        </div>
    </header>
    <main class="relative flex-1 flex items-center">
        <div id="overlay" style="display:none" class="fixed inset-0 bg-black/20 z-10"></div>
        <form id="blog-form" action="#" style="display:none" class="font-pt-sans text-deep-lilac text-md flex flex-col gap-2 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 max-w-3xl p-6 z-20 bg-lavender-mist border border-thistle">
            <h2 id="blog-form-heading" class="font-playfair text-2xl font-bold mb-2">create a post</h2>
            <input type="text" name="title" placeholder="add a title" class="input-field" required>
            <input type="text" name="image" placeholder="add an image (link)" class="input-field" required>
            <textarea name="content" placeholder="write about anything..." class="input-field no-scrollbar" rows="12" required></textarea>
            <button id="btn-post" type="button" class="btn-primary mt-2">submit post</button>
        </form>

        <article id="post-view" style="display:none" class="text-deep-lilac text-md flex flex-col gap-4 fixed top-8 left-1/2 -translate-x-1/2 w-2/3 max-w-4xl p-10 z-20 bg-lavender-mist border border-thistle">
            <div id="post-view-actions" style="display:none" class="flex gap-2 self-end">
                <button id="post-view-update" type="button" class="btn-nav">update</button>
                <button id="post-view-delete" type="button" class="btn-nav">delete</button>
            </div>
            <h2 id="post-view-title" class="font-playfair text-3xl font-bold leading-snug"></h2>
            <p id="post-view-subtitle" class="font-playfair italic font-semibold text-lg"></p>
            <img id="post-view-image" alt="post banner" class="w-full aspect-4/3 object-cover">
            <div id="post-view-content" class="font-pt-sans text-deep-lilac text-base leading-relaxed whitespace-pre-wrap"></div>
        </article>

        <section id="posts" class="w-full px-8 overflow-hidden">
            <div class="flex gap-8 pb-4 no-scrollbar">
            </div>
        </section>
    </main>
    <script src="app.js"></script>
</body>

</html>