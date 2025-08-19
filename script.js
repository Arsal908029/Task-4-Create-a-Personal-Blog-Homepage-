// Sample blog post data
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with React Hooks",
        excerpt: "Learn how to use React Hooks to simplify your functional components and manage state effectively.",
        image: "1.png",
        date: "May 15, 2023",
        category: "tech"
    },
    {
        id: 2,
        title: "Hiking the Swiss Alps",
        excerpt: "My incredible journey through the breathtaking landscapes of the Swiss Alps and what you need to know before you go.",
        image: "2.jpg",
        date: "April 22, 2023",
        category: "travel"
    },
    {
        id: 3,
        title: "The Best Street Food in Bangkok",
        excerpt: "A culinary adventure through Bangkok's vibrant street food scene, from pad thai to mango sticky rice.",
        image: "3.jpg",
        date: "March 30, 2023",
        category: "food"
    },
    {
        id: 4,
        title: "Building Responsive UIs with CSS Grid",
        excerpt: "How to create flexible and responsive layouts using CSS Grid, with practical examples and code snippets.",
        image: "4.jpg",
        date: "March 15, 2023",
        category: "tech"
    },
    {
        id: 5,
        title: "Santorini: Beyond the Blue Domes",
        excerpt: "Discovering the hidden gems of Santorini that most tourists miss, from secret beaches to local tavernas.",
        image: "5.jpg",
        date: "February 28, 2023",
        category: "travel"
    },
    {
        id: 6,
        title: "Homemade Sourdough Bread Recipe",
        excerpt: "My foolproof recipe for making delicious sourdough bread at home, with step-by-step instructions and tips.",
        image: "6.jpg",
        date: "February 10, 2023",
        category: "food"
    },
    {
        id: 7,
        title: "Introduction to Web Accessibility",
        excerpt: "Why web accessibility matters and how to make your websites more inclusive for all users.",
        image: "7.jpg",
        date: "January 25, 2023",
        category: "tech"
    },
    {
        id: 8,
        title: "Japanese Cherry Blossom Festival",
        excerpt: "Experiencing the magical Hanami season in Japan and the cultural significance of cherry blossoms.",
        image: "8.jpg",
        date: "January 15, 2023",
        category: "travel"
    },
    {
        id: 9,
        title: "10 Mediterranean Diet Staples",
        excerpt: "Essential ingredients for a healthy Mediterranean diet and how to incorporate them into your meals.",
        image: "9.jpg",
        date: "January 5, 2023",
        category: "food"
    }
];

// Constants for pagination
const POSTS_PER_PAGE = 6;
let currentPage = 1;
let currentCategory = 'all';
let currentSearchTerm = '';

// DOM elements
const postsContainer = document.getElementById('posts-container');
const paginationElement = document.getElementById('pagination');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize the blog
function initBlog() {
    displayPosts();
    setupPagination();
    setupCategoryFilters();
    setupSearch();
}

// Filter posts based on category and search term
function getFilteredPosts() {
    return blogPosts.filter(post => {
        const matchesCategory = currentCategory === 'all' || post.category === currentCategory;
        const matchesSearch = post.title.toLowerCase().includes(currentSearchTerm.toLowerCase()) || 
                             post.excerpt.toLowerCase().includes(currentSearchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });
}

// Display posts for the current page
function displayPosts() {
    const filteredPosts = getFilteredPosts();
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
    
    postsContainer.innerHTML = '';
    
    if (paginatedPosts.length === 0) {
        postsContainer.innerHTML = '<p class="no-posts">No posts found. Try a different search or category.</p>';
        return;
    }
    
    paginatedPosts.forEach(post => {
        const postElement = document.createElement('article');
        postElement.classList.add('post-card');
        postElement.innerHTML = `
            <img src="${post.image}" alt="${post.title}" class="post-image">
            <div class="post-content">
                <h2 class="post-title">${post.title}</h2>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta">
                    <span>${post.date}</span>
                    <span class="post-category">${post.category}</span>
                </div>
            </div>
        `;
        postsContainer.appendChild(postElement);
    });
}

// Setup pagination buttons
function setupPagination() {
    const filteredPosts = getFilteredPosts();
    const pageCount = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
    
    paginationElement.innerHTML = '';
    
    if (pageCount <= 1) return;
    
    for (let i = 1; i <= pageCount; i++) {
        const button = document.createElement('button');
        button.innerText = i;
        button.classList.add('page-btn');
        if (i === currentPage) {
            button.classList.add('active');
        }
        button.addEventListener('click', () => {
            currentPage = i;
            displayPosts();
            updatePaginationButtons();
        });
        paginationElement.appendChild(button);
    }
}

// Update pagination button states
function updatePaginationButtons() {
    const buttons = document.querySelectorAll('.page-btn');
    buttons.forEach(button => {
        button.classList.remove('active');
        if (parseInt(button.innerText) === currentPage) {
            button.classList.add('active');
        }
    });
}

// Setup category filter buttons
function setupCategoryFilters() {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update current category and reset page
            currentCategory = button.dataset.category;
            currentPage = 1;
            
            // Refresh display
            displayPosts();
            setupPagination();
        });
    });
}

// Setup search functionality
function setupSearch() {
    searchInput.addEventListener('input', () => {
        currentSearchTerm = searchInput.value;
        currentPage = 1;
        displayPosts();
        setupPagination();
    });
}

// Initialize the blog when the page loads
document.addEventListener('DOMContentLoaded', initBlog);