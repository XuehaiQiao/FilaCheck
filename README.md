# 🧵 Filament Inspector

**Filament Inspector** is a comprehensive, client-side web application designed to help 3D printing enthusiasts and professionals filter, compare, and analyze a massive database of 3D printing filaments from top industry brands. 

Whether you need to find the cheapest PLA, the stiffest Carbon Fiber Nylon, or just want to visually compare the mechanical properties of different PETG blends side-by-side, Filament Inspector makes it effortless.

![Filament Inspector Demo](https://img.shields.io/badge/Status-Active-success) ![Vanilla JS](https://img.shields.io/badge/Tech-Vanilla_JS-yellow)

---

## ✨ Features

- **Extensive Database**: Pre-populated with **49 filaments** from leading brands including **Bambu Lab**, **Polymaker**, **SUNLU**, **Prusament**, and **eSUN**. Covers materials from basic PLA to engineering-grade PAHT-CF and PC.
- **Advanced Filtering & Sorting**: Dynamically filter by brand, material type, max price, or bed temperature. Sort the grid by Tensile Strength, Heat Deflection Temperature (HDT), Price, or Name.
- **Side-by-Side Comparison**: Select up to 6 filaments and hit "Compare Now" to view a detailed table breakdown.
- **Radar Chart Visualization**: The comparison modal features three interactive **Chart.js Radar Charts** to visually map out:
  - 🛠️ **Mechanical Properties** (Tensile, Flexural, Elongation, Izod Impact)
  - 💧 **Physical Properties** (Density, Water Absorption, Melt Flow)
  - 🌡️ **Print Settings** (Temperatures, Speeds, Fan)
- **Dark Mode**: Sleek, fully persistent dark mode theme that dynamically adjusts chart colors and UI elements.
- **Local Notes System**: Add private, persistent notes to any filament card (e.g., "Prints best at 215°C with 0.98 flow rate"). Notes are securely saved in your browser's Local Storage.

## 🚀 Getting Started

Because Filament Inspector is built entirely with Vanilla HTML, CSS, and JavaScript, there is **no build process or compilation required**.

### Quick Start
1. Clone or download this repository.
2. Double-click `index.html` to open it in your default web browser.
3. Start exploring!

*(Note: While the app works perfectly opening the file directly, running a simple local server like `python3 -m http.server` or using VSCode's Live Server extension is recommended for the best experience).*

## 🗂️ Project Structure

- `index.html`: The main structural layout and UI of the application.
- `styles.css`: All styling, including the CSS variable mapping that powers the Light/Dark mode toggling.
- `app.js`: The core logic for rendering cards, managing state (filtering/sorting), handling Local Storage, and drawing the Chart.js radar charts.
- `data.js`: The centralized database array (`filamentsData`) containing the schema and precise material properties for all 49 filaments. 

## 🛠️ Tech Stack
- **HTML5 & CSS3** (Flexbox/Grid, CSS Variables)
- **Vanilla JavaScript** (ES6+)
- **Chart.js** (Loaded via public CDN for data visualization)
- **FontAwesome** (Loaded via public CDN for iconography)

## 📝 How to Add New Filaments
Adding a new filament to the application is incredibly simple. Just open `data.js` and append a new object to the `filamentsData` array following the existing schema. 

The application will **automatically** recognize the new entry, generate new filters in the sidebar if it's a new brand or material type, and render it in the grid!

```javascript
{
    id: "your_custom_id",
    brand: "BrandName",
    type: "PLA",
    name: "Product Name",
    description: "A brief description of the filament.",
    physicalProps: { density: 1.24, meltFlowIndex: "10", waterAbsorption: 0.4 },
    mechanicalProps: { tensileStrength: 45, elongationAtBreak: 15, flexuralStrength: 75, flexuralModulus: 2500, izodImpactStrength: 5 },
    thermalProps: { heatDeflectionTemp: 55 },
    printSettings: { printTempMin: 190, printTempMax: 230, bedTempMin: 50, bedTempMax: 60, printSpeed: "50-100", fanSpeed: 100, enclosureRequired: false },
    pricePerKg: 19.99, 
    storeLink: "https://example.com",
    notes: ""
}
```

## 🤝 Contributing
Feel free to submit pull requests if you have accurate Technical Data Sheet (TDS) information for new filaments that should be added to the default database!
