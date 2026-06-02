# Culinary Canvas 🍽️ — Interactive Multi-Restaurant Menu

Culinary Canvas is a premium, highly interactive, and visually stunning digital menu web application built using **React**, **Vite**, **Framer Motion**, and **Tailwind CSS**. It provides a top-tier digital dining companion experience for restaurants, featuring beautiful animations, category exploration, dietary filters, real-time search, and a mock "Call Waiter" table-routing system.

---

## ✨ Features

- 🏨 **Multi-Restaurant Support:** Easily switch between different restaurant concepts (e.g., *The Saffron Heritage* and *The Spice Coast*) with tailored themes, custom color schemes, and unique branding.
- 🥗 **Smart Dietary Filtering:** Instantly filter dishes by **All**, **Veg**, and **Non-Veg** with micro-animated pill selections.
- 🔍 **Real-Time Word Search:** Quickly search for items across the entire menu with immediate keyword filtering.
- 🛎️ **Interactive "Call Waiter" Feature:**
  - Select your table number through a sleek popup modal.
  - Track request status in real-time with an animated progress toast (Summoning Staff ➡️ Staff Assigned).
- 🎨 **Premium Aesthetics & Animations:**
  - Customized typography (Playfair Display & Inter) for an upscale hospitality feel.
  - Immersive loading state with rotating chef hats.
  - Smooth parallax layout, smooth layout transitions (`AnimatePresence`), and scroll-linked progress indicator.
  - Dynamic responsive cards, hover effects, and premium gold gradients.
- 🔗 **Category & Navigation Deep Linking:** Integrates with `react-router-dom` to update URL parameters (`?category=...`), making category selections shareable.

---

## 🛠️ Technology Stack

- **Core Framework:** React 19 + Vite (Fast HMR)
- **Styling & Theme:** Tailwind CSS 4 + Autoprefixer & PostCSS
- **Animations:** Framer Motion (for smooth layouts, modals, and status toasts)
- **Icons:** Lucide React
- **Routing:** React Router v7

---

## 📁 Directory Structure

```text
menu/
├── public/                # Static assets
├── src/
│   ├── assets/            # Local images and graphic assets
│   ├── components/        # Reusable UI components
│   │   ├── MenuCategoryTabs.jsx  # Category navigation tabs with slide transition
│   │   ├── MenuHeader.jsx        # Premium banner and restaurant branding header
│   │   └── MenuItem.jsx          # Beautiful food item card with dietary tag and price
│   ├── data/
│   │   └── menu.json      # Structured multi-restaurant menu database
│   ├── pages/
│   │   └── MenuPage.jsx   # Main page orchestrating search, filter, and waiter toast states
│   ├── App.jsx            # Routing and core wrapper
│   ├── index.css          # Tailwind directives and custom theme variables
│   └── main.jsx           # Application entry point
├── package.json           # Project dependencies & scripts
├── tailwind.config.js     # Tailwind setup
└── vite.config.js         # Vite configuration
```

---

## 🚀 Getting Started

### 📋 Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 📥 Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd menu
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

### 🏗️ Building for Production

To create a highly optimized production bundle, run:
```bash
npm run build
```
You can preview the built production app locally using:
```bash
npm run preview
```

---

## 💾 Menu Schema structure

The application queries data from `src/data/menu.json`. The schema supports adding new restaurants dynamically:

```json
{
  "restaurants": [
    {
      "id": "restaurant-id",
      "name": "Restaurant Name",
      "tagline": "Slogan",
      "description": "Short bio...",
      "logo": "URL_to_logo",
      "banner": "URL_to_banner",
      "location": "Address Details",
      "timing": "Operating Hours",
      "phone": "Contact Number",
      "featured_recommendation": {
        "title": "Dish Name",
        "description": "Description",
        "action": {
          "category": "category-id",
          "dietary": "Veg/Non-Veg"
        }
      },
      "theme": {
        "primary": "#hexcolor",
        "secondary": "#hexcolor",
        "accent": "#hexcolor"
      },
      "categories": [
        {
          "id": "category-id",
          "name": "Category Name",
          "items": [
            {
              "id": "item-id",
              "name": "Item Name",
              "price": 400,
              "description": "Ingredients & flavor profile...",
              "image": "URL_to_dish_image",
              "dietary": ["Vegetarian", "Vegan"],
              "special": true
            }
          ]
        }
      ]
    }
  ]
}
```

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the menu app or add new interactive features:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.
