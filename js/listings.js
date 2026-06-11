// Listings page functionality
import { db } from './firebase-config.js';
import { collection, getDocs, query, orderBy, limit } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Load all properties
async function loadListings(searchTerm = '', sortBy = 'newest', filterType = '') {
    const listingsGrid = document.getElementById('listings-grid');
    
    try {
        let q = query(collection(db, 'properties'));
        
        // Apply sorting
        if (sortBy === 'price-asc') {
            q = query(q, orderBy('price', 'asc'));
        } else if (sortBy === 'price-desc') {
            q = query(q, orderBy('price', 'desc'));
        } else {
            q = query(q, orderBy('createdAt', 'desc'));
        }
        
        const querySnapshot = await getDocs(q);
        
        listingsGrid.innerHTML = '';
        
        if (querySnapshot.empty) {
            listingsGrid.innerHTML = '<p>No properties found.</p>';
            return;
        }
        
        let properties = [];
        querySnapshot.forEach((doc) => {
            const property = doc.data();
            property.id = doc.id;
            properties.push(property);
        });
        
        // Apply filters
        if (filterType) {
            properties = properties.filter(p => p.type === filterType);
        }
        
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            properties = properties.filter(p => 
                p.title.toLowerCase().includes(searchLower) ||
                p.location.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower)
            );
        }
        
        if (properties.length === 0) {
            listingsGrid.innerHTML = '<p>No properties found matching your criteria.</p>';
            return;
        }
        
        properties.forEach((property) => {
            const propertyCard = createPropertyCard(property, property.id);
            listingsGrid.appendChild(propertyCard);
        });
    } catch (error) {
        console.error('Error loading listings:', error);
        listingsGrid.innerHTML = '<p>Error loading properties. Please try again later.</p>';
    }
}

// Create property card
function createPropertyCard(property, id) {
    const card = document.createElement('div');
    card.className = 'property-card';
    card.onclick = () => {
        window.location.href = `property-details.html?id=${id}`;
    };
    
    card.innerHTML = `
        <img src="${property.image || 'https://via.placeholder.com/400x200'}" alt="${property.title}">
        <div class="property-card-content">
            <h3>${property.title}</h3>
            <div class="price">$${property.price.toLocaleString()}</div>
            <div class="location">${property.location}</div>
            <div class="details">
                <span>${property.bedrooms} Beds</span>
                <span>${property.bathrooms} Baths</span>
                <span>${property.type}</span>
            </div>
        </div>
    `;
    
    return card;
}

// Search listings
window.searchListings = function() {
    const searchInput = document.getElementById('listings-search');
    const searchTerm = searchInput.value.trim();
    const sortBy = document.getElementById('sort-by').value;
    const filterType = document.getElementById('filter-type').value;
    
    loadListings(searchTerm, sortBy, filterType);
};

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search') || '';
    const sortBy = document.getElementById('sort-by').value;
    const filterType = document.getElementById('filter-type').value;
    
    if (searchTerm) {
        document.getElementById('listings-search').value = searchTerm;
    }
    
    // Load listings
    loadListings(searchTerm, sortBy, filterType);
    
    // Add event listeners
    document.getElementById('sort-by').addEventListener('change', () => {
        searchListings();
    });
    
    document.getElementById('filter-type').addEventListener('change', () => {
        searchListings();
    });
    
    document.getElementById('listings-search').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchListings();
        }
    });
});

