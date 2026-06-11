// Property details page functionality
import { db } from './firebase-config.js';
import { doc, getDoc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Load property details
async function loadPropertyDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');
    
    if (!propertyId) {
        document.getElementById('property-details').innerHTML = '<p>Property not found.</p>';
        return;
    }
    
    try {
        const docRef = doc(db, 'properties', propertyId);
        const docSnap = await getDoc(docRef);
        
        if (!docSnap.exists()) {
            document.getElementById('property-details').innerHTML = '<p>Property not found.</p>';
            return;
        }
        
        const property = docSnap.data();
        displayPropertyDetails(property);
    } catch (error) {
        console.error('Error loading property details:', error);
        document.getElementById('property-details').innerHTML = '<p>Error loading property details. Please try again later.</p>';
    }
}

// Display property details
function displayPropertyDetails(property) {
    const detailsDiv = document.getElementById('property-details');
    
    detailsDiv.innerHTML = `
        <img src="${property.image || 'https://via.placeholder.com/800x400'}" alt="${property.title}" class="property-details-image">
        <div class="property-details-info">
            <h1>${property.title}</h1>
            <div class="price">$${property.price.toLocaleString()}</div>
            <div class="location">📍 ${property.location}</div>
            <div class="property-specs">
                <div class="spec-item">
                    <strong>${property.bedrooms}</strong>
                    <span>Bedrooms</span>
                </div>
                <div class="spec-item">
                    <strong>${property.bathrooms}</strong>
                    <span>Bathrooms</span>
                </div>
                <div class="spec-item">
                    <strong>${property.type}</strong>
                    <span>Type</span>
                </div>
            </div>
            <div class="description">
                <h2>Description</h2>
                <p>${property.description}</p>
            </div>
        </div>
    `;
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadPropertyDetails();
});

