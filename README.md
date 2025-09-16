# MEHU SHALOM Church Website

A modern church website built with Next.js 14 and Tailwind CSS, inspired by the "POWER PACKED SUNDAY" flyer design.

## Features

- **Bold Typography**: Large, impactful text that matches the flyer design
- **Three-Section Layout**: 
  - Top section with church branding and event title
  - Middle section with pastor image and theme information
  - Bottom section with event details and call-to-action buttons
- **Responsive Design**: Works on both desktop and mobile devices
- **Dark Green Color Scheme**: Matches the church branding from the flyer

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Adding Your Pastor's Image

1. Place your pastor's image in the `public` folder
2. Update the Hero component in `components/Hero.jsx` to use your image:

```jsx
// Replace the placeholder div with:
<img 
  src="/your-pastor-image.jpg" 
  alt="Pastor Name" 
  className="w-full h-full object-cover rounded-2xl"
/>
```

### Updating Content

Edit the `components/Hero.jsx` file to update:
- Church name and branding
- Event title and theme
- Pastor's name
- Service times and location
- Call-to-action button text

### Adding Background Image

1. Place your background image in the `public` folder
2. Update the background image path in the Hero component:

```jsx
<div className="absolute inset-0 bg-[url('/your-background-image.jpg')] bg-cover bg-center opacity-20"></div>
```

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   └── Hero.jsx
├── public/
│   └── (add your images here)
├── tailwind.config.js
├── next.config.js
└── package.json
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **Tailwind CSS**: Utility-first CSS framework
- **React**: JavaScript library for building user interfaces

## Design Inspiration

This website is directly inspired by the "POWER PACKED SUNDAY" church flyer, featuring:
- Bold, high-contrast typography
- Dark green color scheme
- Asymmetric layout with strong visual hierarchy
- Modern, clean design elements

