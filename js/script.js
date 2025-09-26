// ===== GLOBAL VARIABLES =====
let recipes = [];
let filteredRecipes = [];

// ===== RECIPE DATA =====
const recipeData = [
    {
        id: 1,
        title: "Classic Margherita Pizza",
        description: "A traditional Italian pizza with fresh tomatoes, mozzarella, and basil.",
        image: "images/pizza-margherita.jpg",
        category: "dinner",
        difficulty: "medium",
        cookTime: 30,
        prepTime: 20,
        servings: 4,
        ingredients: [
            "500g pizza dough",
            "400g canned tomatoes",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "2 cloves garlic",
            "Extra virgin olive oil",
            "Salt and pepper"
        ],
        instructions: [
            "Preheat oven to 250°C (482°F)",
            "Roll out the pizza dough",
            "Spread crushed tomatoes over the base",
            "Add sliced mozzarella and garlic",
            "Drizzle with olive oil",
            "Bake for 10-12 minutes",
            "Garnish with fresh basil"
        ]
    },
    {
        id: 2,
        title: "Fluffy Pancakes",
        description: "Light and airy pancakes perfect for a weekend breakfast.",
        image: "images/pancakes.jpg",
        category: "breakfast",
        difficulty: "easy",
        cookTime: 15,
        prepTime: 10,
        servings: 4,
        ingredients: [
            "2 cups all-purpose flour",
            "2 tbsp sugar",
            "2 tsp baking powder",
            "1/2 tsp salt",
            "2 eggs",
            "1 3/4 cups milk",
            "1/4 cup melted butter"
        ],
        instructions: [
            "Mix dry ingredients in a bowl",
            "Whisk wet ingredients separately",
            "Combine wet and dry ingredients",
            "Heat griddle over medium heat",
            "Pour 1/4 cup batter per pancake",
            "Cook until bubbles form",
            "Flip and cook until golden"
        ]
    },
    {
        id: 3,
        title: "Chocolate Chip Cookies",
        description: "Soft and chewy cookies loaded with chocolate chips.",
        image: "images/chocolate-cookies.jpg",
        category: "dessert",
        difficulty: "easy",
        cookTime: 12,
        prepTime: 15,
        servings: 24,
        ingredients: [
            "2 1/4 cups all-purpose flour",
            "1 tsp baking soda",
            "1 tsp salt",
            "1 cup butter, softened",
            "3/4 cup granulated sugar",
            "3/4 cup brown sugar",
            "2 large eggs",
            "2 tsp vanilla extract",
            "2 cups chocolate chips"
        ],
        instructions: [
            "Preheat oven to 375°F (190°C)",
            "Mix flour, baking soda, and salt",
            "Cream butter and sugars",
            "Beat in eggs and vanilla",
            "Gradually blend in flour mixture",
            "Stir in chocolate chips",
            "Drop rounded tablespoons onto ungreased sheets",
            "Bake 9-11 minutes until golden"
        ]
    },
    {
        id: 4,
        title: "Grilled Salmon",
        description: "Perfectly grilled salmon with herbs and lemon.",
        image: "images/grilled-salmon.jpg",
        category: "dinner",
        difficulty: "medium",
        cookTime: 15,
        prepTime: 10,
        servings: 4,
        ingredients: [
            "4 salmon fillets",
            "2 tbsp olive oil",
            "2 cloves garlic, minced",
            "1 lemon, juiced",
            "Fresh dill",
            "Salt and pepper",
            "Lemon wedges for serving"
        ],
        instructions: [
            "Preheat grill to medium-high",
            "Mix olive oil, garlic, and lemon juice",
            "Season salmon with salt and pepper",
            "Brush with oil mixture",
            "Grill 4-5 minutes per side",
            "Garnish with fresh dill",
            "Serve with lemon wedges"
        ]
    },
    {
        id: 5,
        title: "Caesar Salad",
        description: "Classic Caesar salad with homemade croutons and dressing.",
        image: "images/caesar-salad.jpg",
        category: "lunch",
        difficulty: "easy",
        cookTime: 0,
        prepTime: 20,
        servings: 4,
        ingredients: [
            "1 head romaine lettuce",
            "1/2 cup parmesan cheese",
            "1/4 cup croutons",
            "2 cloves garlic",
            "2 anchovy fillets",
            "1 egg yolk",
            "1/4 cup olive oil",
            "1 lemon, juiced",
            "Worcestershire sauce"
        ],
        instructions: [
            "Wash and chop romaine lettuce",
            "Make croutons by toasting bread cubes",
            "Prepare Caesar dressing",
            "Toss lettuce with dressing",
            "Add croutons and parmesan",
            "Serve immediately"
        ]
    },
    {
        id: 6,
        title: "Beef Stir Fry",
        description: "Quick and flavorful beef stir fry with vegetables.",
        image: "images/beef-stir-fry.jpg",
        category: "dinner",
        difficulty: "medium",
        cookTime: 15,
        prepTime: 15,
        servings: 4,
        ingredients: [
            "500g beef sirloin, sliced",
            "2 bell peppers, sliced",
            "1 onion, sliced",
            "2 cloves garlic, minced",
            "1 inch ginger, grated",
            "3 tbsp soy sauce",
            "2 tbsp oyster sauce",
            "1 tbsp sesame oil",
            "2 tbsp vegetable oil"
        ],
        instructions: [
            "Heat oil in wok or large pan",
            "Stir fry beef until browned",
            "Add garlic and ginger",
            "Add vegetables and stir fry",
            "Mix in sauces",
            "Cook until vegetables are tender",
            "Serve over rice"
        ]
    },
    {
        id: 7,
        title: "Fruit Smoothie Bowl",
        description: "Healthy and colorful smoothie bowl topped with fresh fruits.",
        image: "images/smoothie-bowl.jpg",
        category: "breakfast",
        difficulty: "easy",
        cookTime: 0,
        prepTime: 10,
        servings: 2,
        ingredients: [
            "2 frozen bananas",
            "1 cup frozen berries",
            "1/2 cup almond milk",
            "1 tbsp honey",
            "Fresh fruits for topping",
            "Granola",
            "Chia seeds"
        ],
        instructions: [
            "Blend frozen fruits with almond milk",
            "Add honey for sweetness",
            "Pour into bowls",
            "Top with fresh fruits",
            "Sprinkle with granola and chia seeds",
            "Serve immediately"
        ]
    },
    {
        id: 8,
        title: "Chicken Tacos",
        description: "Spicy chicken tacos with fresh toppings and homemade salsa.",
        image: "images/chicken-tacos.jpg",
        category: "lunch",
        difficulty: "easy",
        cookTime: 20,
        prepTime: 15,
        servings: 6,
        ingredients: [
            "500g chicken breast, diced",
            "1 packet taco seasoning",
            "6 taco shells",
            "1 cup lettuce, shredded",
            "1 tomato, diced",
            "1/2 cup cheddar cheese",
            "Sour cream",
            "Salsa"
        ],
        instructions: [
            "Season chicken with taco seasoning",
            "Cook chicken until done",
            "Warm taco shells",
            "Fill shells with chicken",
            "Add lettuce, tomato, and cheese",
            "Top with sour cream and salsa",
            "Serve immediately"
        ]
    }
];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize recipes
    recipes = [...recipeData];
    filteredRecipes = [...recipes];
    
    // Initialize based on current page
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'home':
            initializeHomePage();
            break;
        case 'recipes':
            initializeRecipesPage();
            break;
        case 'gallery':
            initializeGalleryPage();
            break;
        case 'contact':
            initializeContactPage();
            break;
        case 'about':
            initializeAboutPage();
            break;
    }
    
    // Initialize common features
    initializeMobileMenu();
    initializeNewsletterForm();
    initializeFAQ();
    initializeURLFilters();
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('recipes')) return 'recipes';
    if (path.includes('gallery')) return 'gallery';
    if (path.includes('contact')) return 'contact';
    if (path.includes('about')) return 'about';
    return 'home';
}

// ===== MOBILE MENU =====
function initializeMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', toggleMobileMenu);
        
        // Close menu when clicking on links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}

function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

function closeMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
}

// ===== HOME PAGE =====
function initializeHomePage() {
    const featuredRecipes = document.getElementById('featured-recipes');
    if (featuredRecipes) {
        displayFeaturedRecipes();
    }
    
    const randomRecipeBtn = document.getElementById('random-recipe-btn');
    if (randomRecipeBtn) {
        randomRecipeBtn.addEventListener('click', showRandomRecipe);
    }
}

function displayFeaturedRecipes() {
    const featuredRecipes = document.getElementById('featured-recipes');
    const featured = recipes.slice(0, 3);
    featuredRecipes.innerHTML = featured.map(recipe => createRecipeCard(recipe)).join('');
    
    // Add click handlers to recipe cards
    addRecipeCardHandlers();
}

function showRandomRecipe() {
    const randomIndex = Math.floor(Math.random() * recipes.length);
    const randomRecipe = recipes[randomIndex];
    const randomRecipeDisplay = document.getElementById('random-recipe-display');
    
    randomRecipeDisplay.innerHTML = `
        <div class="random-recipe-card">
            <div class="recipe-image">
                <img src="${randomRecipe.image}" alt="${randomRecipe.title}">
                <div class="recipe-category">${randomRecipe.category}</div>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${randomRecipe.title}</h3>
                <p class="recipe-description">${randomRecipe.description}</p>
                <div class="recipe-meta">
                    <span class="recipe-time">⏱️ ${randomRecipe.cookTime} min</span>
                    <span class="recipe-difficulty difficulty-${randomRecipe.difficulty}">${randomRecipe.difficulty}</span>
                </div>
                <button class="btn btn-primary" onclick="showRecipeModal(${randomRecipe.id})">View Recipe</button>
            </div>
        </div>
    `;
    
    randomRecipeDisplay.style.display = 'block';
    randomRecipeDisplay.scrollIntoView({ behavior: 'smooth' });
}

// ===== RECIPES PAGE =====
function initializeRecipesPage() {
    const recipesGrid = document.getElementById('recipes-grid');
    if (recipesGrid) {
        displayRecipes();
        setupRecipeFilters();
        setupRecipeModal();
    }
}

function displayRecipes() {
    const recipesGrid = document.getElementById('recipes-grid');
    const noResults = document.getElementById('no-results');
    const loadingSpinner = document.getElementById('loading-spinner');
    
    if (filteredRecipes.length === 0) {
        recipesGrid.innerHTML = '';
        noResults.style.display = 'block';
        loadingSpinner.style.display = 'none';
        return;
    }
    
    noResults.style.display = 'none';
    loadingSpinner.style.display = 'block';
    
    setTimeout(() => {
        recipesGrid.innerHTML = filteredRecipes.map(recipe => createRecipeCard(recipe)).join('');
        loadingSpinner.style.display = 'none';
        addRecipeCardHandlers();
        updateFilterResults();
    }, 500);
}

function createRecipeCard(recipe) {
    return `
        <div class="recipe-card" onclick="showRecipeModal(${recipe.id})">
            <div class="recipe-image">
                <img src="${recipe.image}" alt="${recipe.title}">
                <div class="recipe-category">${recipe.category}</div>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span class="recipe-time">⏱️ ${recipe.cookTime} min</span>
                    <span class="recipe-difficulty difficulty-${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
            </div>
        </div>
    `;
}

function addRecipeCardHandlers() {
    const recipeCards = document.querySelectorAll('.recipe-card');
    recipeCards.forEach(card => {
        card.addEventListener('click', function() {
            const recipeId = parseInt(this.onclick.toString().match(/\d+/)[0]);
            showRecipeModal(recipeId);
        });
    });
}

function setupRecipeFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const difficultyFilter = document.getElementById('difficulty-filter');
    const timeFilter = document.getElementById('time-filter');
    const searchInput = document.getElementById('search-input');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterRecipes);
    }
    
    if (difficultyFilter) {
        difficultyFilter.addEventListener('change', filterRecipes);
    }
    
    if (timeFilter) {
        timeFilter.addEventListener('change', filterRecipes);
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce(filterRecipes, 300));
    }
}

function filterRecipes() {
    const categoryFilter = document.getElementById('category-filter');
    const difficultyFilter = document.getElementById('difficulty-filter');
    const timeFilter = document.getElementById('time-filter');
    const searchInput = document.getElementById('search-input');
    
    const category = categoryFilter ? categoryFilter.value : 'all';
    const difficulty = difficultyFilter ? difficultyFilter.value : 'all';
    const time = timeFilter ? timeFilter.value : 'all';
    const search = searchInput ? searchInput.value.toLowerCase() : '';
    
    filteredRecipes = recipes.filter(recipe => {
        const categoryMatch = category === 'all' || recipe.category === category;
        const difficultyMatch = difficulty === 'all' || recipe.difficulty === difficulty;
        const timeMatch = time === 'all' || recipe.cookTime <= parseInt(time);
        const searchMatch = search === '' || 
            recipe.title.toLowerCase().includes(search) ||
            recipe.description.toLowerCase().includes(search) ||
            recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(search));
        
        return categoryMatch && difficultyMatch && timeMatch && searchMatch;
    });
    
    displayRecipes();
}

function updateFilterResults() {
    const filterResultsText = document.getElementById('filter-results-text');
    if (filterResultsText) {
        const count = filteredRecipes.length;
        const total = recipes.length;
        filterResultsText.textContent = `Showing ${count} of ${total} recipes`;
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== RECIPE MODAL =====
function setupRecipeModal() {
    const closeModal = document.getElementById('close-modal');
    const recipeModal = document.getElementById('recipe-modal');
    
    if (closeModal) {
        closeModal.addEventListener('click', closeRecipeModal);
    }
    
    if (recipeModal) {
        recipeModal.addEventListener('click', function(e) {
            if (e.target === recipeModal) {
                closeRecipeModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && recipeModal.style.display === 'block') {
            closeRecipeModal();
        }
    });
}

function showRecipeModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    const modalBody = document.getElementById('modal-body');
    const recipeModal = document.getElementById('recipe-modal');
    
    modalBody.innerHTML = `
        <div class="recipe-modal-content">
            <div class="recipe-modal-image">
                <img src="${recipe.image}" alt="${recipe.title}">
                <div class="recipe-category">${recipe.category}</div>
            </div>
            <div class="recipe-modal-info">
                <h2 class="recipe-modal-title">${recipe.title}</h2>
                <p class="recipe-modal-description">${recipe.description}</p>
                
                <div class="recipe-modal-meta">
                    <div class="meta-item">
                        <span class="meta-label">Prep Time:</span>
                        <span class="meta-value">${recipe.prepTime} min</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Cook Time:</span>
                        <span class="meta-value">${recipe.cookTime} min</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Servings:</span>
                        <span class="meta-value">${recipe.servings}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Difficulty:</span>
                        <span class="meta-value difficulty-${recipe.difficulty}">${recipe.difficulty}</span>
                    </div>
                </div>
                
                <div class="recipe-sections">
                    <div class="ingredients-section">
                        <h3>Ingredients</h3>
                        <ul class="ingredients-list">
                            ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="instructions-section">
                        <h3>Instructions</h3>
                        <ol class="instructions-list">
                            ${recipe.instructions.map((instruction, index) => 
                                `<li><span class="step-number">${index + 1}</span>${instruction}</li>`
                            ).join('')}
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    recipeModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
    const recipeModal = document.getElementById('recipe-modal');
    recipeModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ===== GALLERY PAGE =====
function initializeGalleryPage() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (galleryGrid) {
        displayGallery();
        setupGalleryFilters();
        setupLightbox();
    }
}

function displayGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    const galleryItems = recipes.map(recipe => ({
        id: recipe.id,
        title: recipe.title,
        image: recipe.image,
        category: recipe.category,
        time: recipe.cookTime
    }));
    
    galleryGrid.innerHTML = galleryItems.map(item => createGalleryItem(item)).join('');
}

function createGalleryItem(item) {
    return `
        <div class="gallery-item" data-category="${item.category}" onclick="openLightbox(${item.id})">
            <img src="${item.image}" alt="${item.title}">
            <div class="gallery-overlay">
                <h3 class="gallery-title">${item.title}</h3>
                <p class="gallery-category">${item.category} • ${item.time} min</p>
            </div>
        </div>
    `;
}

function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items
            const galleryItems = document.querySelectorAll('.gallery-item');
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

function setupLightbox() {
    const lightboxClose = document.getElementById('lightbox-close');
    const lightbox = document.getElementById('lightbox');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', previousImage);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextImage);
    }
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightbox();
        }
    });
}

let currentImageIndex = 0;
let currentGalleryItems = [];

function openLightbox(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    currentGalleryItems = recipes.map(r => ({
        id: r.id,
        title: r.title,
        image: r.image,
        category: r.category,
        time: r.cookTime,
        description: r.description
    }));
    
    currentImageIndex = currentGalleryItems.findIndex(item => item.id === recipeId);
    
    updateLightboxContent();
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function updateLightboxContent() {
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxCategory = document.getElementById('lightbox-category');
    const lightboxTime = document.getElementById('lightbox-time');
    
    const item = currentGalleryItems[currentImageIndex];
    lightboxImage.src = item.image;
    lightboxTitle.textContent = item.title;
    lightboxDescription.textContent = item.description;
    lightboxCategory.textContent = item.category;
    lightboxTime.textContent = `${item.time} min`;
}

function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + currentGalleryItems.length) % currentGalleryItems.length;
    updateLightboxContent();
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentGalleryItems.length;
    updateLightboxContent();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ===== CONTACT PAGE =====
function initializeContactPage() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
        setupFormValidation();
    }
}

function setupFormValidation() {
    const contactForm = document.getElementById('contact-form');
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}-error`);
    
    let isValid = true;
    let errorMessage = '';
    
    switch(fieldName) {
        case 'name':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
        case 'subject':
            if (value === '') {
                isValid = false;
                errorMessage = 'Please select a subject';
            }
            break;
        case 'message':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters long';
            }
            break;
    }
    
    if (isValid) {
        field.classList.remove('error');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    } else {
        field.classList.add('error');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
        }
    }
    
    return isValid;
}

function clearFieldError(e) {
    const field = e.target;
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}-error`);
    
    field.classList.remove('error');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    const inputs = e.target.querySelectorAll('input[required], select[required], textarea[required]');
    let isFormValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        return;
    }
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Reset form
        e.target.reset();
        
        // Show success message
        const successMessage = document.getElementById('success-message');
        successMessage.style.display = 'block';
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth' });
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
        
        console.log('Form submitted:', data);
    }, 2000);
}

// ===== ABOUT PAGE =====
function initializeAboutPage() {
    // About page specific initialization if needed
    console.log('About page initialized');
}

// ===== FAQ FUNCTIONALITY =====
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ===== NEWSLETTER FORM =====
function initializeNewsletterForm() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', handleNewsletterForm);
    });
}

function handleNewsletterForm(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (email) {
        // Show success message
        const button = e.target.querySelector('button');
        const originalText = button.textContent;
        button.textContent = 'Subscribed!';
        button.style.backgroundColor = '#28a745';
        
        // Reset after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
            e.target.reset();
        }, 3000);
        
        console.log('Newsletter subscription:', email);
    }
}

// ===== URL FILTERS =====
function initializeURLFilters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const categoryFilter = document.getElementById('category-filter');
        if (categoryFilter) {
            categoryFilter.value = category;
            filterRecipes();
        }
    }
}
