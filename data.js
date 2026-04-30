const filamentsData = [
    {
        id: "sunlu_pla_plus",
        brand: "SUNLU",
        type: "PLA+",
        name: "SUNLU PLA+",
        description: "Upgraded PLA with higher toughness, better layer adhesion, and smoother surface finish compared to standard PLA. Extremely easy to print with low shrinkage.",
        physicalProps: {
            density: 1.24, // g/cm³
            meltFlowIndex: "7-9 (190°C, 2.16kg)", // g/10min
            waterAbsorption: 0.5 // %
        },
        mechanicalProps: {
            tensileStrength: 60, // MPa
            elongationAtBreak: 29, // %
            flexuralStrength: 87, // MPa
            flexuralModulus: 3642, // MPa
            izodImpactStrength: 7, // kJ/m²
        },
        thermalProps: {
            heatDeflectionTemp: 55 // °C
        },
        printSettings: {
            printTempMin: 210,
            printTempMax: 235,
            bedTempMin: 45,
            bedTempMax: 60,
            printSpeed: "50-100", // mm/s
            fanSpeed: 100, // %
            enclosureRequired: false
        },
        pricePerKg: 19.99,
        storeLink: "https://www.sunlu.com/collections/pla-plus",
        tdsLink: "https://www.sunlu.com/",
        notes: ""
    },
    {
        id: "esun_pla_plus",
        brand: "eSUN",
        type: "PLA+",
        name: "eSUN PLA+",
        description: "FDA approved material. Extracted and purified from corn grain. High rigidity, good glossiness and transparency.",
        physicalProps: {
            density: 1.23, // g/cm³
            meltFlowIndex: "2-4 (190°C, 2.16kg)", // g/10min
            waterAbsorption: 0.5 // %
        },
        mechanicalProps: {
            tensileStrength: 65, // MPa
            elongationAtBreak: 12, // %
            flexuralStrength: 97, // MPa
            flexuralModulus: 3600, // MPa
            izodImpactStrength: 8.5, // kJ/m²
        },
        thermalProps: {
            heatDeflectionTemp: 53 // °C
        },
        printSettings: {
            printTempMin: 210,
            printTempMax: 230,
            bedTempMin: 45,
            bedTempMax: 60,
            printSpeed: "40-100", // mm/s
            fanSpeed: 100, // %
            enclosureRequired: false
        },
        pricePerKg: 21.99,
        storeLink: "https://www.esun3d.net/",
        tdsLink: "https://www.esun3d.net/",
        notes: ""
    },
    {
        id: "sunlu_petg",
        brand: "SUNLU",
        type: "PETG",
        name: "SUNLU Standard PETG",
        description: "Excellent layer adhesion, high impact resistance, and good chemical resistance. A great middle-ground between PLA and ABS.",
        physicalProps: {
            density: 1.27, // g/cm³
            meltFlowIndex: "6-10 (220°C, 2.16kg)", // g/10min
            waterAbsorption: 0.13 // %
        },
        mechanicalProps: {
            tensileStrength: 49, // MPa
            elongationAtBreak: 228, // %
            flexuralStrength: 68, // MPa
            flexuralModulus: 2027, // MPa
            izodImpactStrength: 8, // kJ/m²
        },
        thermalProps: {
            heatDeflectionTemp: 68 // °C
        },
        printSettings: {
            printTempMin: 220,
            printTempMax: 250,
            bedTempMin: 70,
            bedTempMax: 80,
            printSpeed: "40-80", // mm/s
            fanSpeed: 50, // %
            enclosureRequired: false
        },
        pricePerKg: 18.99,
        storeLink: "https://www.sunlu.com/collections/petg",
        tdsLink: "https://www.sunlu.com/",
        notes: ""
    },
    {
        id: "sunlu_abs",
        brand: "SUNLU",
        type: "ABS",
        name: "SUNLU Standard ABS",
        description: "High temperature resistance, excellent toughness, and easily post-processed (acetone smoothing). Requires an enclosure to prevent warping.",
        physicalProps: {
            density: 1.04, // g/cm³
            meltFlowIndex: "12-19 (220°C, 10kg)", // g/10min
            waterAbsorption: 1.0 // %
        },
        mechanicalProps: {
            tensileStrength: 43, // MPa
            elongationAtBreak: 22, // %
            flexuralStrength: 66, // MPa
            flexuralModulus: 2358, // MPa
            izodImpactStrength: 19, // kJ/m²
        },
        thermalProps: {
            heatDeflectionTemp: 95 // °C
        },
        printSettings: {
            printTempMin: 240,
            printTempMax: 270,
            bedTempMin: 80,
            bedTempMax: 120,
            printSpeed: "40-60", // mm/s
            fanSpeed: 0, // %
            enclosureRequired: true
        },
        pricePerKg: 19.99,
        storeLink: "https://www.sunlu.com/collections/abs",
        tdsLink: "https://www.sunlu.com/",
        notes: ""
    },
    {
        id: "esun_abs_plus",
        brand: "eSUN",
        type: "ABS",
        name: "eSUN ABS+",
        description: "Optimized ABS. Less shrinkage, less warping, and better layer adhesion than standard ABS.",
        physicalProps: {
            density: 1.06, // g/cm³
            meltFlowIndex: "15 (220°C, 10kg)", // g/10min
            waterAbsorption: 0.8 // %
        },
        mechanicalProps: {
            tensileStrength: 40, // MPa
            elongationAtBreak: 30, // %
            flexuralStrength: 68, // MPa
            flexuralModulus: 2443, // MPa
            izodImpactStrength: 42, // kJ/m²
        },
        thermalProps: {
            heatDeflectionTemp: 90 // °C
        },
        printSettings: {
            printTempMin: 220,
            printTempMax: 260,
            bedTempMin: 90,
            bedTempMax: 110,
            printSpeed: "40-60", // mm/s
            fanSpeed: 0, // %
            enclosureRequired: true
        },
        pricePerKg: 22.99,
        storeLink: "https://www.esun3d.net/",
        tdsLink: "https://www.esun3d.net/",
        notes: ""
    },
    {
        id: "sunlu_tpu",
        brand: "SUNLU",
        type: "TPU",
        name: "SUNLU TPU (95A)",
        description: "Flexible, high wear resistance, and oil resistant. Prints best with direct drive extruders.",
        physicalProps: {
            density: 1.21, // g/cm³
            meltFlowIndex: "5-8 (190°C, 2.16kg)", // g/10min
            waterAbsorption: 1.2 // %
        },
        mechanicalProps: {
            tensileStrength: 30, // MPa
            elongationAtBreak: 500, // %
            flexuralStrength: 0, // N/A
            flexuralModulus: 0, // N/A
            izodImpactStrength: 0, // N/A
        },
        thermalProps: {
            heatDeflectionTemp: 50 // °C
        },
        printSettings: {
            printTempMin: 205,
            printTempMax: 230,
            bedTempMin: 40,
            bedTempMax: 50,
            printSpeed: "20-40", // mm/s
            fanSpeed: 100, // %
            enclosureRequired: false
        },
        pricePerKg: 25.99,
        storeLink: "https://www.sunlu.com/collections/tpu",
        tdsLink: "https://www.sunlu.com/",
        notes: ""
    },
    {
        id: "polymaker_polyterra_pla",
        brand: "Polymaker",
        type: "PLA",
        name: "PolyTerra PLA",
        description: "A bioplastic based 3D printing filament designed from the ground up to create the next generation of PLA, providing ease of use, printing quality, speed and reliability.",
        physicalProps: {
            density: 1.31,
            meltFlowIndex: "14-20 (210°C, 2.16kg)",
            waterAbsorption: 0.4
        },
        mechanicalProps: {
            tensileStrength: 35,
            elongationAtBreak: 15,
            flexuralStrength: 52,
            flexuralModulus: 1800,
            izodImpactStrength: 5
        },
        thermalProps: {
            heatDeflectionTemp: 52
        },
        printSettings: {
            printTempMin: 190,
            printTempMax: 230,
            bedTempMin: 25,
            bedTempMax: 60,
            printSpeed: "30-70",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 19.99,
        storeLink: "https://us.polymaker.com/products/polyterra-pla",
        tdsLink: "https://us.polymaker.com/",
        notes: ""
    },
    {
        id: "bambu_petg_basic",
        brand: "Bambu Lab",
        type: "PETG",
        name: "PETG Basic",
        description: "Bambu PETG Basic is known for its impact and water resistance, high flexibility, strong layer adhesion, and a great middle ground between PLA and ABS/ASA.",
        physicalProps: {
            density: 1.28,
            meltFlowIndex: "10-15 (240°C, 10kg)",
            waterAbsorption: 0.1
        },
        mechanicalProps: {
            tensileStrength: 47,
            elongationAtBreak: 150,
            flexuralStrength: 76,
            flexuralModulus: 2150,
            izodImpactStrength: 10
        },
        thermalProps: {
            heatDeflectionTemp: 70
        },
        printSettings: {
            printTempMin: 240,
            printTempMax: 270,
            bedTempMin: 65,
            bedTempMax: 80,
            printSpeed: "100-250",
            fanSpeed: 50,
            enclosureRequired: false
        },
        pricePerKg: 24.99,
        storeLink: "https://us.store.bambulab.com/",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "prusament_asa",
        brand: "Prusament",
        type: "ASA",
        name: "Prusament ASA",
        description: "ASA is similar to ABS but much more UV resistant, making it perfect for outdoor use. It maintains its mechanical properties and color over time outdoors.",
        physicalProps: {
            density: 1.07,
            meltFlowIndex: "12 (220°C, 10kg)",
            waterAbsorption: 0.8
        },
        mechanicalProps: {
            tensileStrength: 42,
            elongationAtBreak: 9,
            flexuralStrength: 72,
            flexuralModulus: 2000,
            izodImpactStrength: 18
        },
        thermalProps: {
            heatDeflectionTemp: 93
        },
        printSettings: {
            printTempMin: 255,
            printTempMax: 265,
            bedTempMin: 105,
            bedTempMax: 115,
            printSpeed: "40-60",
            fanSpeed: 20,
            enclosureRequired: true
        },
        pricePerKg: 29.99,
        storeLink: "https://www.prusa3d.com/category/prusament-asa/",
        tdsLink: "https://www.prusa3d.com/",
        notes: ""
    },
    {
        id: "esun_enpa_cf",
        brand: "eSUN",
        type: "Nylon (PA)",
        name: "ePA-CF",
        description: "Carbon fiber reinforced Nylon. High strength, high rigidity, good toughness, wear resistance, and heat resistance. Great for functional parts.",
        physicalProps: {
            density: 1.15,
            meltFlowIndex: "6-10 (260°C, 2.16kg)",
            waterAbsorption: 2.5
        },
        mechanicalProps: {
            tensileStrength: 105,
            elongationAtBreak: 8,
            flexuralStrength: 145,
            flexuralModulus: 4800,
            izodImpactStrength: 12
        },
        thermalProps: {
            heatDeflectionTemp: 120
        },
        printSettings: {
            printTempMin: 260,
            printTempMax: 290,
            bedTempMin: 80,
            bedTempMax: 100,
            printSpeed: "30-60",
            fanSpeed: 0,
            enclosureRequired: true
        },
        pricePerKg: 55.99,
        storeLink: "https://www.esun3d.net/",
        tdsLink: "https://www.esun3d.net/",
        notes: ""
    },
    {
        id: "polymaker_polylite_pc",
        brand: "Polymaker",
        type: "PC",
        name: "PolyLite PC",
        description: "PolyLite PC is an independent PC formulation offering excellent stiffness and heat resistance with light diffusing properties.",
        physicalProps: {
            density: 1.19,
            meltFlowIndex: "8-12 (260°C, 1.2kg)",
            waterAbsorption: 0.2
        },
        mechanicalProps: {
            tensileStrength: 62,
            elongationAtBreak: 12,
            flexuralStrength: 100,
            flexuralModulus: 2500,
            izodImpactStrength: 15
        },
        thermalProps: {
            heatDeflectionTemp: 113
        },
        printSettings: {
            printTempMin: 250,
            printTempMax: 270,
            bedTempMin: 90,
            bedTempMax: 105,
            printSpeed: "30-50",
            fanSpeed: 0,
            enclosureRequired: true
        },
        pricePerKg: 39.99,
        storeLink: "https://us.polymaker.com/products/polylite-pc",
        tdsLink: "https://us.polymaker.com/",
        notes: ""
    }
];
