// Main page functionality
import { db } from './firebase-config.js';
import { collection, getDocs, query, limit, orderBy } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Load featured properties
async function loadFeaturedProperties() {
    const propertiesGrid = document.getElementById('featured-properties');
    
    try {
        const q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'), limit(6));
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
            propertiesGrid.innerHTML = '<p>No properties available at the moment.</p>';
            return;
        }
        
        propertiesGrid.innerHTML = '';
        
        querySnapshot.forEach((doc) => {
            const property = doc.data();
            const propertyCard = createPropertyCard(property, doc.id);
            propertiesGrid.appendChild(propertyCard);
        });
    } catch (error) {
        console.error('Error loading properties:', error);
        propertiesGrid.innerHTML = '<p>Error loading properties. Please try again later.</p>';
    }
}

// Create property card element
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

// Handle search
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        window.location.href = `listings.html?search=${encodeURIComponent(searchTerm)}`;
    } else {
        window.location.href = 'listings.html';
    }
}

// Add enter key support for search
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
    
    loadFeaturedProperties();
});

