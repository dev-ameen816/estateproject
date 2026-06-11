# EstateHub - Quick Technical Reference

## 🔑 Key Information

**Live URL**: https://ameen-ddd68.web.app  
**Project ID**: ameen-ddd68  
**Admin Email**: adiamohameen011@gmail.com  
**Paystack Key**: pk_test_91d9ef3d91415896c3b8147ad7feec232d30136a (Test Mode)

---

## 🗄️ Database Collections

### Properties Collection
```javascript
{
  title: string,
  description: string,
  price: number,
  type: "house" | "apartment" | "condo" | "villa",
  location: string,
  bedrooms: number,
  bathrooms: number,
  image: string (Firebase Storage URL),
  createdAt: Timestamp,
  userId: string,
  userEmail: string
}
```

### Users Collection
```javascript
{
  uid: string,
  name: string,
  email: string,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Purchases Collection
```javascript
{
  userId: string,
  userEmail: string,
  propertyId: string,
  propertyTitle: string,
  propertyPrice: number,
  propertyImage: string,
  propertyLocation: string,
  paystackReference: string,
  purchasedAt: Timestamp
}
```

---

## 🔒 Security Rules Summary

**Properties**: Read (all), Write (authenticated)  
**Users**: Read/Write (own data only)  
**Purchases**: Read (authenticated), Write (own purchases only)  
**Storage**: Read (all), Write (authenticated)

---

## 📁 Key Files

- `index.html` - Homepage
- `property-details.html` - Property details & purchase
- `buy-sell.html` - List/buy properties
- `purchases.html` - User purchases
- `admin.html` - Admin panel
- `settings.html` - User settings

---

## 🎯 Main Features

1. User Authentication (Sign up, Login, Password reset)
2. Property Browsing (Search, Filter, View details)
3. Property Upload (Image upload to Firebase Storage)
4. Purchase System (Paystack integration)
5. Purchase Tracking (My Purchases page)
6. Admin Panel (Dashboard, Property/User management)

---

## 🔧 Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6 Modules)
- **Backend**: Firebase (Auth, Firestore, Storage, Hosting)
- **Payment**: Paystack SDK (Inline checkout)
- **Deployment**: Firebase Hosting

---

## 💡 Key Functions

- `getPurchasedPropertyIds()` - Filters purchased properties
- `loadProperties()` - Fetches properties from Firestore
- `handlePurchase()` - Processes Paystack payment
- `onAuthStateChanged()` - Manages authentication state

---

## 🚨 Common Issues & Fixes

1. **Properties not showing** → Check `serverTimestamp()` usage
2. **Paystack not working** → Must use HTTPS (deployed site)
3. **Purchased properties showing** → Check `getPurchasedPropertyIds()` filter
4. **Admin access denied** → Verify admin email in code

---

## 📊 Statistics to Mention

- 3 Firestore Collections
- 10+ HTML Pages
- 4 CSS Files (main, components, admin, animations)
- Payment integration (Paystack)
- Real-time database (Firestore)
- Cloud storage (Firebase Storage)

---

**Keep this handy during your defense! 📝**

