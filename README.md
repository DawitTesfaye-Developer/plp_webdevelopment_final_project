# Maaddii Food - Ethiopian Cuisine Website

A modern, responsive multipage Ethiopian food recipe website built with HTML5, CSS3, and JavaScript. Maaddii Food provides an intuitive platform for discovering, browsing, and exploring authentic Ethiopian recipes with an elegant user interface and interactive features that celebrate the rich culinary heritage of Ethiopia.

## 🌟 Features

### Core Functionality
- **Multipage Website**: 5 comprehensive pages (Home, About, Recipes, Contact, Gallery)
- **Responsive Design**: Fully responsive layout using CSS Grid and Flexbox
- **Interactive Elements**: Mobile menu, form validation, recipe filtering, and random recipe generator
- **Recipe Management**: Detailed recipe cards with images, descriptions, and full recipe modals
- **Search & Filter**: Advanced filtering by category, difficulty, cook time, and search terms
- **Image Gallery**: Beautiful food gallery with lightbox functionality
- **Contact Form**: Fully validated contact form with success feedback

### Technical Features
- **Semantic HTML5**: Proper semantic markup for accessibility and SEO
- **Modern CSS**: CSS Grid, Flexbox, custom properties, and responsive design
- **Vanilla JavaScript**: No external dependencies, pure JavaScript for all interactions
- **Form Validation**: Client-side validation with real-time feedback
- **Mobile-First**: Optimized for mobile devices with touch-friendly interactions
- **Cross-Browser Compatible**: Works on all modern browsers

## 📁 Project Structure

```
week-8-assignment-webdevelopment/
├── index.html              # Home page
├── about.html              # About page
├── recipes.html            # Recipes page with filtering
├── contact.html            # Contact page with form
├── gallery.html            # Gallery page with lightbox
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   └── script.js           # JavaScript functionality
├── images/                 # Recipe and team images
│   ├── hero-cooking.jpg
│   ├── pizza-margherita.jpg
│   ├── pancakes.jpg
│   ├── chocolate-cookies.jpg
│   ├── grilled-salmon.jpg
│   ├── caesar-salad.jpg
│   ├── beef-stir-fry.jpg
│   ├── smoothie-bowl.jpg
│   ├── chicken-tacos.jpg
│   ├── chef-story.jpg
│   ├── chef-maria.jpg
│   ├── chef-james.jpg
│   └── nutritionist-sarah.jpg
└── README.md               # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation
1. Clone or download the project files
2. Open the project directory in your file explorer
3. Double-click `index.html` to open in your default browser
4. Or use a local server for development:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

### Development
1. Edit HTML files for content changes
2. Modify `css/styles.css` for styling updates
3. Update `js/script.js` for functionality changes
4. Add new images to the `images/` directory
5. Test changes in your browser

## 📱 Pages Overview

### Home Page (`index.html`)
- Hero section with call-to-action buttons
- Featured recipes showcase
- "Why Choose Us" section with key features
- Random recipe generator
- Newsletter subscription

### About Page (`about.html`)
- Company story and mission
- Team member profiles
- Core values and principles
- Call-to-action section

### Recipes Page (`recipes.html`)
- Comprehensive recipe grid
- Advanced filtering system (category, difficulty, cook time)
- Search functionality
- Recipe modal with detailed instructions
- Responsive recipe cards

### Contact Page (`contact.html`)
- Contact form with validation
- Company contact information
- FAQ section with collapsible answers
- Social media links

### Gallery Page (`gallery.html`)
- Beautiful food photography grid
- Category filtering
- Lightbox image viewer
- Navigation between images

## 🎨 Design Features

### Color Scheme
- Primary: #ff6b35 (Orange)
- Secondary: #f7931e (Light Orange)
- Text: #333 (Dark Gray)
- Background: #fff (White)
- Accent: #f8f9fa (Light Gray)

### Typography
- Font Family: Poppins (Google Fonts)
- Weights: 300, 400, 500, 600, 700
- Responsive font sizes

### Layout
- CSS Grid for main layouts
- Flexbox for component alignment
- Mobile-first responsive design
- Consistent spacing and margins

## ⚡ Interactive Features

### Mobile Menu
- Hamburger menu for mobile devices
- Smooth animations and transitions
- Touch-friendly navigation

### Recipe Filtering
- Filter by category (breakfast, lunch, dinner, dessert, snack)
- Filter by difficulty (easy, medium, hard)
- Filter by cook time (15min, 30min, 1hr, 2hr)
- Real-time search functionality
- Results counter

### Form Validation
- Real-time field validation
- Error messages with specific feedback
- Success confirmation
- Required field indicators

### Recipe Modal
- Detailed recipe information
- Ingredients list
- Step-by-step instructions
- Cooking time and difficulty
- Close on outside click or Escape key

### Gallery Lightbox
- Full-screen image viewing
- Navigation between images
- Image information display
- Keyboard navigation support

## 🔧 Customization

### Adding New Recipes
1. Open `js/script.js`
2. Add new recipe object to the `recipeData` array
3. Include all required properties: id, title, description, image, category, difficulty, cookTime, prepTime, servings, ingredients, instructions
4. Add corresponding image to `images/` directory

### Styling Changes
- Modify CSS custom properties in `:root` for global changes
- Update component styles in `css/styles.css`
- Adjust responsive breakpoints as needed

### Adding New Pages
1. Create new HTML file
2. Include the same header and footer structure
3. Add page-specific content
4. Update navigation menu
5. Add page-specific JavaScript if needed

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Performance

- Optimized images with appropriate sizing
- Minified CSS and JavaScript (in production)
- Lazy loading for images
- Efficient DOM manipulation
- Debounced search functionality

## 🚀 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (usually main)
4. Access site at `https://username.github.io/repository-name`

### Netlify
1. Connect GitHub repository to Netlify
2. Configure build settings (no build needed for static site)
3. Deploy automatically on push
4. Access site at provided Netlify URL

### Vercel
1. Import project to Vercel
2. Configure as static site
3. Deploy with automatic updates
4. Access site at provided Vercel URL

## 🧪 Testing

### Manual Testing
- Test all interactive features
- Verify responsive design on different screen sizes
- Check form validation
- Test navigation between pages
- Verify image loading and gallery functionality

### Validation
- HTML validation: ✅ Valid HTML5
- CSS validation: ✅ Valid CSS3
- Accessibility: Keyboard navigation, screen reader friendly
- Cross-browser testing: Chrome, Firefox, Safari, Edge

## 📝 License

This project is created for educational purposes as part of a web development assignment. Feel free to use and modify for learning purposes.

## 👨‍💻 Author

Created as part of the Programming Languages and Paradigms (PLP) Week 8 Assignment - Web Development.

## 🔮 Future Enhancements

- Backend integration for dynamic content
- User authentication and profiles
- Recipe rating and review system
- Shopping list functionality
- Print-friendly recipe pages
- Dark mode toggle
- Recipe sharing features
- Advanced search with tags
- Recipe scaling calculator

## 📞 Support

For questions or issues with this project, please refer to the contact page on the website or create an issue in the project repository.

---

**Live Demo**: [View the live website](http://localhost:8000) (when running locally)

**Last Updated**: December 2024
