// Buy & Sell page functionality
import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { collection, getDocs, addDoc, query, where, orderBy } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Tab switching
document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Update button states
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update content visibility
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(`${targetTab}-tab`).classList.add('active');
            
            if (targetTab === 'buy') {
                loadBuyProperties();
            }
        });
    });
    
    loadBuyProperties();
});

// Load properties for buy tab
async function loadBuyProperties(filters = {}) {
    const propertiesGrid = document.getElementById('buy-properties-grid');
    
    try {
        let q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'));
        
        if (filters.type) {
            q = query(q, where('type', '==', filters.type));
        }
        
        const querySnapshot = await getDocs(q);
        
        propertiesGrid.innerHTML = '';
        
        if (querySnapshot.empty) {
            propertiesGrid.innerHTML = '<p>No properties found matching your criteria.</p>';
            return;
        }
        
        querySnapshot.forEach((doc) => {
            const property = doc.data();
            
            // Apply price filter
            if (filters.minPrice && property.price < filters.minPrice) return;
            if (filters.maxPrice && property.price > filters.maxPrice) return;
            
            // Apply location filter
            if (filters.location && !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
                return;
            }
            
            const propertyCard = createPropertyCard(property, doc.id);
            propertiesGrid.appendChild(propertyCard);
        });
    } catch (error) {
        console.error('Error loading properties:', error);
        propertiesGrid.innerHTML = '<p>Error loading properties. Please try again later.</p>';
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

// Apply filters
window.applyFilters = function() {
    const filters = {
        type: document.getElementById('filter-type').value,
        minPrice: parseFloat(document.getElementById('filter-min-price').value) || null,
        maxPrice: parseFloat(document.getElementById('filter-max-price').value) || null,
        location: document.getElementById('filter-location').value.trim() || null
    };
    
    loadBuyProperties(filters);
};

// Sell property form
const sellPropertyForm = document.getElementById('sell-property-form');
const sellMessage = document.getElementById('sell-message');

onAuthStateChanged(auth, (user) => {
    if (!user) {
        sellPropertyForm.style.display = 'none';
        sellMessage.innerHTML = '<p>Please <a href="login.html">login</a> to list a property.</p>';
    }
});

sellPropertyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const propertyData = {
        title: document.getElementById('sell-title').value,
        description: document.getElementById('sell-description').value,
        price: parseFloat(document.getElementById('sell-price').value),
        type: document.getElementById('sell-type').value,
        location: document.getElementById('sell-location').value,
        bedrooms: parseInt(document.getElementById('sell-bedrooms').value),
        bathrooms: parseInt(document.getElementById('sell-bathrooms').value),
        image: document.getElementById('sell-image').value,
        createdAt: new Date(),
        userId: auth.currentUser.uid
    };
    
    try {
        await addDoc(collection(db, 'properties'), propertyData);
        showSellMessage('Property listed successfully!', 'success');
        sellPropertyForm.reset();
    } catch (error) {
        console.error('Error listing property:', error);
        showSellMessage('Error listing property. Please try again.', 'error');
    }
});

function showSellMessage(message, type) {
    sellMessage.textContent = message;
    sellMessage.className = `message ${type} show`;
    
    setTimeout(() => {
        sellMessage.classList.remove('show');
    }, 5000);
}

