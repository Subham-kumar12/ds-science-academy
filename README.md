# DS Science Academy - Web Application

A modern, responsive React-based website for DS Science Academy, a premier coaching institute for IIT JEE and NEET preparation.

## Features

- **Modern UI Design**: Beautiful gradient colors and smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Key Sections**:
  - Hero Section: Eye-catching introduction
  - About Us: Institute history and mission
  - Why Choose Us: Six compelling reasons to join
  - Courses: IIT JEE, NEET, and Foundation courses
  - Expert Team: Meet the qualified educators
  - Contact Form: Easy way to get in touch
  - Footer: Complete information and links

## Project Structure

```
dsscience-academy/
├── public/
│   ├── index.html       # Main HTML file
│   └── styles.css       # Global styles
├── src/
│   ├── index.js         # React app with components
│   └── App.css          # Component styles
├── package.json         # Dependencies
└── README.md           # This file
```

## Installation

1. Make sure you have Node.js and npm installed
2. Clone or download the project
3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode
```bash
npm start
```
The app will open at `http://localhost:3000` with hot reload enabled.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `build` folder.

## Components

### Navigation Bar
- Sticky navigation with smooth gradient background
- Quick links to all sections

### Hero Section
- Eye-catching headline and tagline
- Call-to-action button
- Gradient background

### About Section
- Institute description
- Key statistics (Students trained, Success rate, Faculty)

### Features Section
- 6 feature cards highlighting institute benefits
- Hover animations

### Courses Section
- Three course offerings (JEE, NEET, Foundation)
- Course details and enroll buttons

### Team Section
- Featured expert educators
- Role and experience information

### Contact Section
- Functional contact form
- Form validation

### Footer
- Quick links
- Contact information
- Social media links

## Technologies Used

- **React 18**: UI library
- **React DOM**: Rendering library
- **CSS3**: Styling with gradients and animations
- **React Scripts**: Build tool

## Customization

### Update Institute Information
Edit `/src/index.js` and modify:
- Institute name and location
- Phone number and email
- Course details
- Team member information

### Modify Colors
Update the gradient colors in `/public/styles.css`:
- Primary gradient: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Accent color: `#ff6b6b`

### Add More Sections
Add new components in `/src/index.js` and import any needed styles.

## Performance Optimization

- Lazy loading for images (when added)
- CSS animations with GPU acceleration
- Minified production build
- Responsive grid layouts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add student testimonials
- Implement testimonial slider
- Add blog section
- Student portal integration
- Online enrollment system
- Live chat support

## License

© 2026 DS Science Academy. All rights reserved.

## Support

For any issues or questions, contact: info@dsscience.academy
