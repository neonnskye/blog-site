<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>yet another blog</title>
    <link rel="stylesheet" href="style.css">
    <link rel="icon" href="favicon.png">
</head>

<body class="bg-lavender-mist">
    <header class="flex justify-between text-deep-lilac py-4 px-8">
        <div class="font-playfair text-2xl font-bold">
            <h1>yet another blog</h1>
        </div>
        <div class="font-pt-sans flex gap-4 text-md [&>button]:px-2 [&>button]:py-1 [&>button]:hover:bg-lavender-veil [&>button]:cursor-pointer">
            <button id="nav-create">create</button>
            <button id="nav-login">login</button>
            <button id="nav-signup">sign up</button>
            <button id="nav-profile">profile</button>
            <button id="nav-logout">logout</button>
        </div>
    </header>
    <form action="#" class="font-pt-sans text-deep-lilac text-md flex flex-col gap-2 [&>input]:border [&>input]:border-thistle [&>input]:p-1">
        <input type="email" name="email" placeholder="email" required>
        <input type="text" name="username" placeholder="username" required>
        <input type="password" name="password" placeholder="password" required>
        <button id="btn-signup" class="btn-primary">sign up</button>
        <button id="btn-login" class="btn-primary">login</button>
    </form>
</body>

</html>