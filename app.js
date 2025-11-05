// assets/js/app.js
// Main Application Logic

// Global State
let currentPage = 'home';
let currentAuthMode = 'login';
let appData = {
    featuredNews: [],
    news: [],
    events: [],
    categories: []
};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    console.log('App initializing...');
    checkAuth();
    loadInitialData();
});

// Check authentication
function checkAuth() {
    const user = window.auth.getUser();
    const isAuthenticated = window.auth.isAuthenticated();
    
    if (isAuthenticated && user) {
        // Show user menu
        document.getElementById('user-menu').style.display = 'block';
        document.getElementById('login-btn').style.display = 'none';
        document.getElementById('bookmarks-btn').style.display = 'block';
        
        // Update user info
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('user-avatar').textContent = getUserInitials(user.name);
    } else {
        // Show login button
        document.getElementById('user-menu').style.display = 'none';
        document.getElementById('login-btn').style.display = 'flex';
        document.getElementById('bookmarks-btn').style.display = 'none';
    }
}

// Load initial data
async function loadInitialData() {
    try {
        console.log('Loading data from API...');
        
        // Load data in parallel
        const [featuredResponse, newsResponse, eventsResponse, categoriesResponse] = await Promise.allSettled([
            window.newsService.getFeaturedNews(),
            window.newsService.getNews({ limit: 6 }),
            window.eventService.getUpcomingEvents({ limit: 6 }),
            window.api.get(API_ENDPOINTS.CATEGORIES.LIST)
        ]);

        // Process responses
        if (featuredResponse.status === 'fulfilled') {
            const data = featuredResponse.value;
            appData.featuredNews = Array.isArray(data) ? data : (data.data || []);
        }

        if (newsResponse.status === 'fulfilled') {
            const data = newsResponse.value;
            appData.news = Array.isArray(data) ? data : (data.data || []);
        }

        if (eventsResponse.status === 'fulfilled') {
            const data = eventsResponse.value;
            appData.events = Array.isArray(data) ? data : (data.data || []);
        }

        if (categoriesResponse.status === 'fulfilled') {
            const data = categoriesResponse.value;
            appData.categories = Array.isArray(data) ? data : (data.data || []);
        }

        console.log('Data loaded:', appData);
        renderHomePage();
        updateFooterCategories();
        
    } catch (error) {
        console.error('Error loading data:', error);
        showError('Failed to load content. Please refresh the page.');
    }
}

// The rest of the functions from index.html script section
// (renderHomePage, renderNewsCard, etc. - keeping them as they were)

// ... (Include all the other functions from the previous index.html script section)

console.log('App.js loaded successfully');