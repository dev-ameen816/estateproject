# How to Add Favicon to Your Website

## Option 1: Use an Online Favicon Generator (Easiest)

1. Go to [favicon.io](https://favicon.io) or [realfavicongenerator.net](https://realfavicongenerator.net)
2. Upload your logo/image or create a simple icon
3. Download the generated favicon files
4. Place `favicon.ico` in your project root folder
5. Add this to the `<head>` section of all HTML files:

```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
```

## Option 2: Create Simple SVG Favicon

I've created a simple blue house icon for you. Here's what to do:

1. Create a file named `favicon.svg` in your project root
2. Copy this SVG code:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="#3498db"/>
  <path d="M30 70 L50 30 L70 70 Z" fill="white"/>
  <rect x="40" y="70" width="20" height="20" fill="white"/>
</svg>
```

3. Add this to the `<head>` of all HTML files:

```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

## Option 3: Use Your Existing Image

If you want to use one of your existing images:

1. Go to [favicon.io](https://favicon.io/favicon-converter/)
2. Upload `images.jpeg` or any image
3. Download the generated `favicon.ico`
4. Place it in your project root
5. Add to all HTML files:

```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
```

## Quick Add to All Pages

I'll add the favicon link to all your HTML files automatically. Just make sure you have a `favicon.ico` or `favicon.svg` file in your project root.

