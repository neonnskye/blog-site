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
            <h1>yet another blog</h1>
        </div>
        <div class="relative">
            <div class="font-pt-sans flex gap-4 text-md">
                <button id="nav-create" class="btn-nav">create</button>
                <?php if (!isset($_COOKIE['user_id'])): ?>
                    <button id="nav-login" class="btn-nav">login</button>
                    <button id="nav-signup" class="btn-nav">sign up</button>
                <?php else: ?>
                    <button id="nav-profile" class="btn-nav"><?= htmlspecialchars($_COOKIE['username']) ?></button>
                    <button id="nav-logout" class="btn-nav">logout</button>
                <?php endif; ?>
            </div>
            <form id="auth-form" action="#" style="display:none" class="font-pt-sans text-deep-lilac text-md flex flex-col gap-2 absolute top-full right-0 w-64 p-4 z-10">
                <input type="email" name="email" placeholder="email" class="input-field" required>
                <input type="text" name="username" placeholder="username" class="input-field" required>
                <input type="password" name="password" placeholder="password" class="input-field" required>
                <button id="btn-signup" type="button" class="btn-primary">sign up</button>
                <button id="btn-login" type="button" class="btn-primary">login</button>
            </form>
        </div>
    </header>
    <main class="flex-1 flex items-center">
        <div class="relative w-full">
            <form id="blog-form" action="#" style="display:none" class="font-pt-sans text-deep-lilac text-md flex flex-col gap-2 absolute top-8 left-1/2 -translate-x-1/2 w-1/3 max-w-3xl p-4 my-8 z-10">
                <h2 class="font-playfair text-2xl font-bold text-center mb-2">create a post</h2>
                <input type="text" name="title" placeholder="add a title" class="input-field" required>
                <input type="text" name="image" placeholder="add an image (link)" class="input-field" required>
                <textarea name="content" placeholder="write about anything..." class="input-field" rows="12" required></textarea>
                <button id="btn-post" type="button" class="btn-primary">post</button>
            </form>
        </div>

        <section id="posts" class="w-full px-8">
            <div class="flex gap-8 overflow-x-auto pb-4">
                <article class="shrink-0 w-96 bg-white overflow-hidden">
                    <img src="https://picsum.photos/640/480" alt="post banner" class="w-full aspect-4/3 object-cover">
                    <div class="p-6 flex flex-col gap-2 text-black">
                        <h2 class="font-playfair text-2xl font-bold leading-snug">a quiet morning by the lake</h2>
                        <p class="font-playfair italic text-base">@jane | Jan 22</p>
                        <p class="font-pt-sans text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat&hellip;</p>
                    </div>
                </article>
            </div>
        </section>
    </main>
    <script src="app.js"></script>
</body>

</html>