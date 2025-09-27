// ===== GLOBAL VARIABLES =====
let recipes = [];
let filteredRecipes = [];

// ===== RECIPE DATA =====
const recipeData = [
    {
        id: 1,
        title: "Doro Wat (Ethiopian Chicken Stew)",
        description: "Ethiopia's most famous dish - a rich and spicy chicken stew with berbere spice blend, served with injera bread. This traditional dish is the centerpiece of Ethiopian cuisine and perfect for special occasions.",
        image: "images/doro-wat.jpg",
        category: "dinner",
        difficulty: "medium",
        cookTime: 60,
        prepTime: 30,
        servings: 6,
        recommendations: "Perfect for Ethiopian coffee ceremony gatherings and special celebrations. Serve with injera bread, hard-boiled eggs, and traditional Ethiopian sides. Great for introducing friends to Ethiopian cuisine.",
        tips: "Marinate the chicken overnight for deeper flavor. Use authentic berbere spice blend for authentic taste. Cook slowly to develop rich flavors. Serve with plenty of injera for scooping.",
        ingredients: [
            "1 whole chicken, cut into pieces",
            "3 large onions, finely chopped",
            "4 cloves garlic, minced",
            "2 inches fresh ginger, grated",
            "1/4 cup berbere spice blend",
            "1/4 cup niter kibbeh (spiced butter)",
            "2 tbsp tomato paste",
            "4 hard-boiled eggs",
            "Salt to taste",
            "Fresh injera bread"
        ],
        instructions: [
            "Marinate chicken with berbere and salt for 2 hours",
            "Caramelize onions over low heat for 30 minutes",
            "Add garlic, ginger, and tomato paste to onions",
            "Add berbere spice and cook for 5 minutes",
            "Add chicken and cook until tender",
            "Add hard-boiled eggs and simmer 10 minutes",
            "Serve hot with injera bread"
        ]
    },
    {
        id: 2,
        title: "Injera (Ethiopian Sourdough Flatbread)",
        description: "The foundation of Ethiopian cuisine - a spongy, sourdough flatbread made from teff flour. Injera serves as both food and utensil in Ethiopian dining, used to scoop up stews and vegetables.",
        image: "images/injera.jpg",
        category: "breakfast",
        difficulty: "medium",
        cookTime: 20,
        prepTime: 24,
        servings: 8,
        recommendations: "Essential for any Ethiopian meal. Perfect for breakfast with honey and butter, or as the base for lunch and dinner. Great for sharing with family and friends. Can be made ahead and stored for several days.",
        tips: "Start the fermentation process 2-3 days before cooking. Use authentic teff flour for best results. The batter should be thin like crepe batter. Cook on one side only - no flipping needed. Keep warm in a clean cloth.",
        ingredients: [
            "2 cups teff flour",
            "1 cup all-purpose flour",
            "3 cups water",
            "1/2 tsp salt",
            "1/4 tsp active dry yeast",
            "1 tbsp sugar"
        ],
        instructions: [
            "Mix teff flour with 2 cups water and let ferment 2-3 days",
            "Add remaining flour, water, salt, yeast, and sugar",
            "Mix well and let rise for 2-3 hours",
            "Heat a large non-stick pan over medium heat",
            "Pour batter in circular motion to cover pan",
            "Cook until bubbles form and edges lift",
            "Remove and keep warm in clean cloth"
        ]
    },
    {
        id: 3,
        title: "Tibs (Ethiopian Sautéed Meat)",
        description: "A popular Ethiopian dish of sautéed meat with vegetables and spices. Tibs can be made with beef, lamb, or goat, and is often served sizzling hot with injera bread. Perfect for a hearty and flavorful meal.",
        image: "images/tibs.jpg",
        category: "dinner",
        difficulty: "easy",
        cookTime: 20,
        prepTime: 15,
        servings: 4,
        recommendations: "Great for weeknight dinners or special occasions. Perfect with a cold Ethiopian beer or tej (honey wine). Serve with injera and traditional Ethiopian vegetables. Popular choice at Ethiopian restaurants.",
        tips: "Cut meat into small, uniform pieces for even cooking. Use high heat for quick searing. Don't overcook the meat - it should be tender and juicy. Add vegetables at the end to keep them crisp.",
        ingredients: [
            "500g beef or lamb, cut into small pieces",
            "2 onions, sliced",
            "2 bell peppers, sliced",
            "2 tomatoes, chopped",
            "4 cloves garlic, minced",
            "1 inch fresh ginger, grated",
            "2 tbsp berbere spice",
            "1/4 cup niter kibbeh",
            "Salt and pepper to taste",
            "Fresh rosemary"
        ],
        instructions: [
            "Heat niter kibbeh in a large pan over high heat",
            "Add meat and cook until browned",
            "Add onions and cook until softened",
            "Add garlic, ginger, and berbere spice",
            "Add bell peppers and tomatoes",
            "Season with salt and pepper",
            "Garnish with fresh rosemary and serve hot"
        ]
    },
    {
        id: 4,
        title: "Misir Wat (Ethiopian Red Lentil Stew)",
        description: "A hearty and nutritious Ethiopian red lentil stew with berbere spices. This vegetarian dish is rich in protein and flavor, making it a perfect comfort food that's both healthy and satisfying.",
        image: "images/misir-wat.jpg",
        category: "lunch",
        difficulty: "easy",
        cookTime: 30,
        prepTime: 10,
        servings: 6,
        recommendations: "Perfect for vegetarians and vegans. Great for meal prep and can be frozen. Serve with injera bread and fresh vegetables. Excellent source of plant-based protein. Popular during fasting periods.",
        tips: "Rinse lentils well before cooking. Don't overcook - lentils should be tender but not mushy. Adjust berbere spice to your heat preference. Let it simmer slowly to develop rich flavors.",
        ingredients: [
            "2 cups red lentils",
            "1 large onion, chopped",
            "4 cloves garlic, minced",
            "2 inches fresh ginger, grated",
            "3 tbsp berbere spice blend",
            "1/4 cup niter kibbeh",
            "2 tbsp tomato paste",
            "4 cups vegetable broth",
            "Salt to taste",
            "Fresh cilantro for garnish"
        ],
        instructions: [
            "Rinse lentils until water runs clear",
            "Sauté onions in niter kibbeh until golden",
            "Add garlic, ginger, and berbere spice",
            "Add tomato paste and cook for 2 minutes",
            "Add lentils and vegetable broth",
            "Simmer for 25-30 minutes until tender",
            "Garnish with fresh cilantro and serve"
        ]
    },
    {
        id: 5,
        title: "Gomen (Ethiopian Collard Greens)",
        description: "Traditional Ethiopian collard greens cooked with onions, garlic, and spices. This healthy and flavorful side dish is a staple in Ethiopian cuisine and pairs perfectly with any main course.",
        image: "images/gomen.jpg",
        category: "lunch",
        difficulty: "easy",
        cookTime: 25,
        prepTime: 15,
        servings: 4,
        recommendations: "Perfect as a healthy side dish with any Ethiopian meal. Great for vegetarians and vegans. Pairs well with injera bread and other Ethiopian dishes. Can be made ahead and reheated. Excellent source of vitamins and minerals.",
        tips: "Wash collard greens thoroughly to remove dirt. Remove tough stems before cooking. Don't overcook - greens should be tender but still have some texture. Add spices gradually to adjust heat level.",
        ingredients: [
            "2 bunches collard greens, chopped",
            "1 large onion, sliced",
            "4 cloves garlic, minced",
            "2 inches fresh ginger, grated",
            "2 tbsp niter kibbeh",
            "1 tsp turmeric",
            "1/2 tsp cardamom",
            "Salt to taste",
            "Fresh lemon juice"
        ],
        instructions: [
            "Wash and chop collard greens, removing tough stems",
            "Heat niter kibbeh in a large pot",
            "Sauté onions until golden brown",
            "Add garlic, ginger, and spices",
            "Add collard greens and stir well",
            "Cover and cook for 15-20 minutes",
            "Season with salt and lemon juice"
        ]
    },
    {
        id: 6,
        title: "Kitfo (Ethiopian Raw Beef)",
        description: "A traditional Ethiopian dish of minced raw beef seasoned with mitmita spice and niter kibbeh. This delicacy is often served with cottage cheese and spinach, representing the bold flavors of Ethiopian cuisine.",
        image: "images/kitfo.jpg",
        category: "dinner",
        difficulty: "hard",
        cookTime: 0,
        prepTime: 30,
        servings: 4,
        recommendations: "For adventurous eaters and special occasions. Best served with fresh injera and traditional accompaniments. Popular during Ethiopian holidays and celebrations. Use only the freshest, highest quality beef.",
        tips: "Use only the freshest, highest quality beef. Grind the meat just before serving. Keep everything very cold during preparation. Serve immediately after preparation for food safety.",
        ingredients: [
            "500g fresh, high-quality beef (sirloin or tenderloin)",
            "1/4 cup niter kibbeh, melted",
            "2 tbsp mitmita spice blend",
            "1 tsp cardamom",
            "1/2 tsp salt",
            "Fresh injera bread",
            "Ayib (Ethiopian cottage cheese)",
            "Gomen (cooked spinach)"
        ],
        instructions: [
            "Chill beef in freezer for 30 minutes",
            "Grind beef very finely using a meat grinder",
            "Mix with melted niter kibbeh",
            "Add mitmita, cardamom, and salt",
            "Mix well and serve immediately",
            "Serve with injera, ayib, and gomen",
            "Enjoy with traditional Ethiopian coffee"
        ]
    },
    {
        id: 7,
        title: "Shiro (Ethiopian Chickpea Stew)",
        description: "A creamy and flavorful Ethiopian chickpea stew made with ground chickpeas, berbere spices, and niter kibbeh. This vegetarian dish is rich, satisfying, and perfect for any meal of the day.",
        image: "images/shiro.jpg",
        category: "breakfast",
        difficulty: "easy",
        cookTime: 20,
        prepTime: 10,
        servings: 4,
        recommendations: "Perfect for breakfast, lunch, or dinner. Great for vegetarians and vegans. Excellent source of plant-based protein. Can be made ahead and reheated. Popular during Ethiopian fasting periods.",
        tips: "Use fine chickpea flour for smooth texture. Whisk constantly to prevent lumps. Adjust berbere spice to your heat preference. Let it simmer slowly to develop rich flavors.",
        ingredients: [
            "1 cup chickpea flour",
            "1 large onion, chopped",
            "4 cloves garlic, minced",
            "2 inches fresh ginger, grated",
            "3 tbsp berbere spice blend",
            "1/4 cup niter kibbeh",
            "3 cups water or vegetable broth",
            "Salt to taste",
            "Fresh injera bread"
        ],
        instructions: [
            "Sauté onions in niter kibbeh until golden",
            "Add garlic, ginger, and berbere spice",
            "Add chickpea flour and whisk well",
            "Gradually add water while whisking",
            "Simmer for 15-20 minutes until thick",
            "Season with salt to taste",
            "Serve hot with injera bread"
        ]
    },
    {
        id: 8,
        title: "Beyaynetu (Ethiopian Vegetarian Platter)",
        description: "A traditional Ethiopian vegetarian platter featuring an assortment of vegetable dishes served on injera bread. This colorful and nutritious meal showcases the diversity of Ethiopian vegetarian cuisine.",
        image: "images/beyaynetu.jpg",
        category: "lunch",
        difficulty: "medium",
        cookTime: 45,
        prepTime: 30,
        servings: 6,
        recommendations: "Perfect for vegetarians and during fasting periods. Great for sharing with family and friends. Showcases the variety of Ethiopian cuisine. Can be customized with your favorite vegetable dishes. Beautiful presentation for special occasions.",
        tips: "Prepare all dishes ahead of time and keep warm. Arrange dishes in small portions on injera. Use fresh, seasonal vegetables. Balance flavors - some spicy, some mild. Serve with plenty of injera for scooping.",
        ingredients: [
            "Large injera bread for serving",
            "Misir wat (red lentil stew)",
            "Gomen (collard greens)",
            "Shiro (chickpea stew)",
            "Atkilt (cabbage and carrots)",
            "Fasolia (green beans)",
            "Ayib (cottage cheese)",
            "Fresh salad"
        ],
        instructions: [
            "Prepare all vegetable dishes separately",
            "Lay large injera on serving platter",
            "Arrange small portions of each dish",
            "Add ayib and fresh salad",
            "Serve with additional injera for scooping",
            "Enjoy the variety of flavors and textures",
            "Share with family and friends"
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
                <div class="recipe-recommendation">
                    <h4>💡 Why Try This Recipe:</h4>
                    <p>${randomRecipe.recommendations}</p>
                </div>
                <div class="recipe-meta">
                    <span class="recipe-time">⏱️ ${randomRecipe.cookTime} min</span>
                    <span class="recipe-difficulty difficulty-${randomRecipe.difficulty}">${randomRecipe.difficulty}</span>
                </div>
                <button class="btn btn-primary" onclick="showRecipeModal(${randomRecipe.id})">View Full Recipe</button>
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
                    <div class="recommendations-section">
                        <h3>Recommendations</h3>
                        <p class="recommendations-text">${recipe.recommendations}</p>
                    </div>
                    
                    <div class="tips-section">
                        <h3>Chef's Tips</h3>
                        <p class="tips-text">${recipe.tips}</p>
                    </div>
                    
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
