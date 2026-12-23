<!DOCTYPE html>
<html lang="en" data-mode="ocean">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Beyond the Surface — Salwa Fitriya</title>
    <meta name="description" content="An immersive portfolio journey through software development, enterprise systems, business analysis and data analytics." />
    <meta name="theme-color" content="#02060F" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Beyond the Surface — Salwa Fitriya" />
    <meta property="og:description" content="An immersive portfolio journey through software development, enterprise systems, business analysis and data analytics." />
    <link rel="icon" type="image/png" href="{{ asset('icon4.png') }}" />
    <link rel="preload" href="{{ asset('fonts/plus-jakarta-sans-variable.woff2') }}" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="{{ asset('fonts/lawraise-latin.woff2') }}" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="{{ asset('fonts/barlow-condensed-800-latin.woff2') }}" as="font" type="font/woff2" crossorigin />
    @viteReactRefresh
    @vite(['resources/js/app.jsx'])
</head>
<body>
    <div id="app"></div>
</body>
</html>
