// Admin panel functionality
import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { 
    collection, 
    getDocs, 
    addDoc, 
    deleteDoc, 
    doc,
    query,
    orderBy 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Check if user is admin
onAuthStateChanged(auth, (user) => {
    if (!user || user.email !== 'adiamohameen011@gmail.com') {
        window.location.href = 'index.html';
    } else {
        loadAdminData();
    }
});

// Admin menu navigation
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.admin-menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.getAttribute('data-section');
            switchSection(section);
            
            // Update active state
            menuItems.forEach(mi => mi.classList.remove('active'));
            item.classList.add('active');
        });
    });
});

function switchSection(section) {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(sec => sec.classList.remove('active'));
    
    document.getElementById(`${section}-section`).classList.add('active');
}

// Property form
const propertyForm = document.getElementById('property-form');
propertyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const propertyData = {
        title: document.getElementById('prop-title').value,
        description: document.getElementById('prop-description').value,
        price: parseFloat(document.getElementById('prop-price').value),
        type: document.getElementById('prop-type').value,
        location: document.getElementById('prop-location').value,
        bedrooms: parseInt(document.getElementById('prop-bedrooms').value),
        bathrooms: parseInt(document.getElementById('prop-bathrooms').value),
        image: document.getElementById('prop-image').value,
        createdAt: new Date()
    };
    
    try {
        await addDoc(collection(db, 'properties'), propertyData);
        alert('Property added successfully!');
        propertyForm.reset();
        hideAddPropertyForm();
        loadProperties();
    } catch (error) {
        console.error('Error adding property:', error);
        alert('Error adding property. Please try again.');
    }
});

function showAddPropertyForm() {
    document.getElementById('add-property-form').style.display = 'block';
}

function hideAddPropertyForm() {
    document.getElementById('add-property-form').style.display = 'none';
}

// Load properties
async function loadProperties() {
    const propertiesList = document.getElementById('admin-properties-list');
    
    try {
        const q = query(collection(db, 'properties'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        
        propertiesList.innerHTML = '';
        
        if (querySnapshot.empty) {
            propertiesList.innerHTML = '<p>No properties found.</p>';
            return;
        }
        
        querySnapshot.forEach((docSnapshot) => {
            const property = docSnapshot.data();
            const propertyItem = document.createElement('div');
            propertyItem.className = 'property-item';
            propertyItem.innerHTML = `
                <div class="property-item-info">
                    <h4>${property.title}</h4>
                    <p>${property.location} - $${property.price.toLocaleString()}</p>
                    <p>${property.type} | ${property.bedrooms} Beds | ${property.bathrooms} Baths</p>
                </div>
                <div class="property-item-actions">
                    <button class="btn-danger" onclick="deleteProperty('${docSnapshot.id}')">Delete</button>
                </div>
            `;
            propertiesList.appendChild(propertyItem);
        });
    } catch (error) {
        console.error('Error loading properties:', error);
    }
}

// Delete property
window.deleteProperty = async function(propertyId) {
    if (confirm('Are you sure you want to delete this property?')) {
        try {
            await deleteDoc(doc(db, 'properties', propertyId));
            loadProperties();
        } catch (error) {
            console.error('Error deleting property:', error);
            alert('Error deleting property. Please try again.');
        }
    }
};

// Load users
async function loadUsers() {
    const usersList = document.getElementById('users-list');
    
    try {
        const querySnapshot = await getDocs(collection(db, 'users'));
        
        usersList.innerHTML = '';
        
        if (querySnapshot.empty) {
            usersList.innerHTML = '<p>No users found.</p>';
            return;
        }
        
        querySnapshot.forEach((docSnapshot) => {
            const user = docSnapshot.data();
            const userItem = document.createElement('div');
            userItem.className = 'user-item';
            userItem.innerHTML = `
                <div class="user-item-info">
                    <h4>${user.name}</h4>
                    <p>${user.email}</p>
                </div>
            `;
            usersList.appendChild(userItem);
        });
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

// Load analytics
async function loadAnalytics() {
    try {
        const propertiesSnapshot = await getDocs(collection(db, 'properties'));
        const usersSnapshot = await getDocs(collection(db, 'users'));
        
        document.getElementById('total-properties').textContent = propertiesSnapshot.size;
        document.getElementById('total-users').textContent = usersSnapshot.size;
        document.getElementById('active-listings').textContent = propertiesSnapshot.size;
    } catch (error) {
        console.error('Error loading analytics:', error);
    }
}

// Load all admin data
function loadAdminData() {
    loadProperties();
    loadUsers();
    loadAnalytics();
}

// Make functions available globally
window.showAddPropertyForm = showAddPropertyForm;
window.hideAddPropertyForm = hideAddPropertyForm;

