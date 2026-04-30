const filamentsData = [
    {
        id: "sunlu_pla_plus",
        brand: "SUNLU",
        type: "PLA",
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
        type: "PLA",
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
    },
    {
        id: "bambu_pla_basic",
        brand: "Bambu Lab",
        type: "PLA",
        name: "PLA Basic",
        description: "Bambu PLA Basic is a high-speed, beginner-friendly 3D printing filament. It offers high rigidity, excellent tensile strength, and great layer adhesion.",
        physicalProps: {
            density: 1.24,
            meltFlowIndex: "38.5 (210°C, 2.16kg)",
            waterAbsorption: 0.4
        },
        mechanicalProps: {
            tensileStrength: 46,
            elongationAtBreak: 14,
            flexuralStrength: 82,
            flexuralModulus: 2900,
            izodImpactStrength: 3.5
        },
        thermalProps: {
            heatDeflectionTemp: 55
        },
        printSettings: {
            printTempMin: 190,
            printTempMax: 230,
            bedTempMin: 35,
            bedTempMax: 45,
            printSpeed: "100-300",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 27.99,
        storeLink: "https://us.store.bambulab.com/products/pla-basic-filament",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_pla_matte",
        brand: "Bambu Lab",
        type: "PLA",
        name: "PLA Matte",
        description: "Bambu PLA Matte provides a matte surface finish which hides layer lines. It is easy to print, fast, and has low shrinkage.",
        physicalProps: {
            density: 1.24,
            meltFlowIndex: "38 (210°C, 2.16kg)",
            waterAbsorption: 0.4
        },
        mechanicalProps: {
            tensileStrength: 32,
            elongationAtBreak: 16,
            flexuralStrength: 58,
            flexuralModulus: 2400,
            izodImpactStrength: 3.1
        },
        thermalProps: {
            heatDeflectionTemp: 56
        },
        printSettings: {
            printTempMin: 190,
            printTempMax: 230,
            bedTempMin: 35,
            bedTempMax: 45,
            printSpeed: "100-300",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 27.99,
        storeLink: "https://us.store.bambulab.com/products/pla-matte-filament",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_pla_silk",
        brand: "Bambu Lab",
        type: "PLA",
        name: "PLA Silk",
        description: "Bambu PLA Silk delivers a glossy, silk-like finish. It is ideal for aesthetic models but has slightly lower layer adhesion.",
        physicalProps: {
            density: 1.24,
            meltFlowIndex: "20 (210°C, 2.16kg)",
            waterAbsorption: 0.4
        },
        mechanicalProps: {
            tensileStrength: 35,
            elongationAtBreak: 10,
            flexuralStrength: 65,
            flexuralModulus: 2800,
            izodImpactStrength: 2.8
        },
        thermalProps: {
            heatDeflectionTemp: 55
        },
        printSettings: {
            printTempMin: 210,
            printTempMax: 230,
            bedTempMin: 35,
            bedTempMax: 45,
            printSpeed: "50-150",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 27.99,
        storeLink: "https://us.store.bambulab.com/products/pla-silk-filament",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_pla_tough",
        brand: "Bambu Lab",
        type: "PLA",
        name: "PLA Tough",
        description: "Bambu PLA Tough is engineered for higher impact resistance and mechanical performance while maintaining PLA's ease of printing.",
        physicalProps: {
            density: 1.22,
            meltFlowIndex: "25 (210°C, 2.16kg)",
            waterAbsorption: 0.4
        },
        mechanicalProps: {
            tensileStrength: 40,
            elongationAtBreak: 25,
            flexuralStrength: 75,
            flexuralModulus: 2500,
            izodImpactStrength: 10.5
        },
        thermalProps: {
            heatDeflectionTemp: 58
        },
        printSettings: {
            printTempMin: 190,
            printTempMax: 230,
            bedTempMin: 35,
            bedTempMax: 45,
            printSpeed: "100-300",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 27.99,
        storeLink: "https://us.store.bambulab.com/products/pla-tough",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_pla_cf",
        brand: "Bambu Lab",
        type: "PLA-CF",
        name: "PLA-CF",
        description: "PLA reinforced with Carbon Fiber. Offers high stiffness, good strength, and a stunning matte finish that hides layer lines perfectly.",
        physicalProps: {
            density: 1.28,
            meltFlowIndex: "18 (210°C, 2.16kg)",
            waterAbsorption: 0.4
        },
        mechanicalProps: {
            tensileStrength: 52,
            elongationAtBreak: 5,
            flexuralStrength: 95,
            flexuralModulus: 3800,
            izodImpactStrength: 4.5
        },
        thermalProps: {
            heatDeflectionTemp: 60
        },
        printSettings: {
            printTempMin: 210,
            printTempMax: 240,
            bedTempMin: 35,
            bedTempMax: 45,
            printSpeed: "100-200",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 34.99,
        storeLink: "https://us.store.bambulab.com/products/pla-cf",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_petg_translucent",
        brand: "Bambu Lab",
        type: "PETG",
        name: "PETG Translucent",
        description: "Bambu PETG Translucent provides excellent light transmission alongside the durability and water resistance of standard PETG.",
        physicalProps: {
            density: 1.28,
            meltFlowIndex: "12 (240°C, 10kg)",
            waterAbsorption: 0.1
        },
        mechanicalProps: {
            tensileStrength: 45,
            elongationAtBreak: 120,
            flexuralStrength: 70,
            flexuralModulus: 2000,
            izodImpactStrength: 9.5
        },
        thermalProps: {
            heatDeflectionTemp: 70
        },
        printSettings: {
            printTempMin: 240,
            printTempMax: 270,
            bedTempMin: 65,
            bedTempMax: 80,
            printSpeed: "100-200",
            fanSpeed: 50,
            enclosureRequired: false
        },
        pricePerKg: 24.99,
        storeLink: "https://us.store.bambulab.com/products/petg-translucent",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_petg_cf",
        brand: "Bambu Lab",
        type: "PETG-CF",
        name: "PETG-CF",
        description: "PETG reinforced with carbon fibers. It features a premium matte finish, enhanced stiffness, and significantly reduced stringing.",
        physicalProps: {
            density: 1.30,
            meltFlowIndex: "10 (240°C, 10kg)",
            waterAbsorption: 0.1
        },
        mechanicalProps: {
            tensileStrength: 55,
            elongationAtBreak: 8,
            flexuralStrength: 85,
            flexuralModulus: 3200,
            izodImpactStrength: 6.5
        },
        thermalProps: {
            heatDeflectionTemp: 74
        },
        printSettings: {
            printTempMin: 240,
            printTempMax: 270,
            bedTempMin: 65,
            bedTempMax: 80,
            printSpeed: "100-200",
            fanSpeed: 50,
            enclosureRequired: false
        },
        pricePerKg: 34.99,
        storeLink: "https://us.store.bambulab.com/products/petg-cf",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_abs",
        brand: "Bambu Lab",
        type: "ABS",
        name: "ABS",
        description: "Bambu ABS is designed for high temperature resistance and excellent impact strength, perfect for functional parts. Requires enclosure.",
        physicalProps: {
            density: 1.05,
            meltFlowIndex: "15 (220°C, 10kg)",
            waterAbsorption: 0.6
        },
        mechanicalProps: {
            tensileStrength: 42,
            elongationAtBreak: 25,
            flexuralStrength: 68,
            flexuralModulus: 2400,
            izodImpactStrength: 30
        },
        thermalProps: {
            heatDeflectionTemp: 98
        },
        printSettings: {
            printTempMin: 240,
            printTempMax: 270,
            bedTempMin: 90,
            bedTempMax: 100,
            printSpeed: "100-300",
            fanSpeed: 0,
            enclosureRequired: true
        },
        pricePerKg: 24.99,
        storeLink: "https://us.store.bambulab.com/products/abs-filament",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_tpu_95a",
        brand: "Bambu Lab",
        type: "TPU",
        name: "TPU 95A",
        description: "Bambu TPU 95A offers great flexibility and rebound. It is highly resistant to wear, impact, and oils.",
        physicalProps: {
            density: 1.20,
            meltFlowIndex: "11 (190°C, 2.16kg)",
            waterAbsorption: 1.0
        },
        mechanicalProps: {
            tensileStrength: 33,
            elongationAtBreak: 500,
            flexuralStrength: 0,
            flexuralModulus: 0,
            izodImpactStrength: 0
        },
        thermalProps: {
            heatDeflectionTemp: 55
        },
        printSettings: {
            printTempMin: 200,
            printTempMax: 230,
            bedTempMin: 35,
            bedTempMax: 45,
            printSpeed: "20-40",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 39.99,
        storeLink: "https://us.store.bambulab.com/products/tpu-95a",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_tpu_95a_hf",
        brand: "Bambu Lab",
        type: "TPU",
        name: "TPU 95A HF",
        description: "High Flow TPU 95A allows for print speeds nearly 3x faster than traditional TPU, without sacrificing layer adhesion or flexibility.",
        physicalProps: {
            density: 1.20,
            meltFlowIndex: "30 (190°C, 2.16kg)",
            waterAbsorption: 1.0
        },
        mechanicalProps: {
            tensileStrength: 30,
            elongationAtBreak: 450,
            flexuralStrength: 0,
            flexuralModulus: 0,
            izodImpactStrength: 0
        },
        thermalProps: {
            heatDeflectionTemp: 52
        },
        printSettings: {
            printTempMin: 200,
            printTempMax: 230,
            bedTempMin: 35,
            bedTempMax: 45,
            printSpeed: "100-200",
            fanSpeed: 100,
            enclosureRequired: false
        },
        pricePerKg: 39.99,
        storeLink: "https://us.store.bambulab.com/products/tpu-95a-hf",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_pc",
        brand: "Bambu Lab",
        type: "PC",
        name: "PC",
        description: "Bambu PC is an engineering-grade material offering extreme toughness, excellent heat resistance, and high strength.",
        physicalProps: {
            density: 1.19,
            meltFlowIndex: "12 (260°C, 1.2kg)",
            waterAbsorption: 0.2
        },
        mechanicalProps: {
            tensileStrength: 65,
            elongationAtBreak: 15,
            flexuralStrength: 105,
            flexuralModulus: 2400,
            izodImpactStrength: 16
        },
        thermalProps: {
            heatDeflectionTemp: 114
        },
        printSettings: {
            printTempMin: 260,
            printTempMax: 280,
            bedTempMin: 90,
            bedTempMax: 110,
            printSpeed: "50-150",
            fanSpeed: 0,
            enclosureRequired: true
        },
        pricePerKg: 39.99,
        storeLink: "https://us.store.bambulab.com/products/pc",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_paht_cf",
        brand: "Bambu Lab",
        type: "PAHT-CF",
        name: "PAHT-CF",
        description: "High-Temperature Polyamide combined with Carbon Fiber. Delivers extreme heat deflection and structural rigidity.",
        physicalProps: {
            density: 1.15,
            meltFlowIndex: "6 (260°C, 2.16kg)",
            waterAbsorption: 1.2
        },
        mechanicalProps: {
            tensileStrength: 110,
            elongationAtBreak: 6,
            flexuralStrength: 155,
            flexuralModulus: 5200,
            izodImpactStrength: 14
        },
        thermalProps: {
            heatDeflectionTemp: 194
        },
        printSettings: {
            printTempMin: 260,
            printTempMax: 290,
            bedTempMin: 90,
            bedTempMax: 110,
            printSpeed: "30-100",
            fanSpeed: 0,
            enclosureRequired: true
        },
        pricePerKg: 49.99,
        storeLink: "https://us.store.bambulab.com/products/paht-cf",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_pa6_cf",
        brand: "Bambu Lab",
        type: "PA6-CF",
        name: "PA6-CF",
        description: "Nylon 6 reinforced with Carbon Fiber. Offers exceptional stiffness, strength, and great layer adhesion for load-bearing parts.",
        physicalProps: {
            density: 1.15,
            meltFlowIndex: "8 (260°C, 2.16kg)",
            waterAbsorption: 2.0
        },
        mechanicalProps: {
            tensileStrength: 125,
            elongationAtBreak: 5,
            flexuralStrength: 170,
            flexuralModulus: 6000,
            izodImpactStrength: 12
        },
        thermalProps: {
            heatDeflectionTemp: 210
        },
        printSettings: {
            printTempMin: 260,
            printTempMax: 290,
            bedTempMin: 90,
            bedTempMax: 110,
            printSpeed: "30-100",
            fanSpeed: 0,
            enclosureRequired: true
        },
        pricePerKg: 49.99,
        storeLink: "https://us.store.bambulab.com/products/pa6-cf",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "bambu_pet_cf",
        brand: "Bambu Lab",
        type: "PET-CF",
        name: "PET-CF",
        description: "High-performance PET mixed with Carbon Fiber. Extremely low moisture absorption, very low shrinkage, and impressive strength.",
        physicalProps: {
            density: 1.35,
            meltFlowIndex: "15 (260°C, 2.16kg)",
            waterAbsorption: 0.1
        },
        mechanicalProps: {
            tensileStrength: 85,
            elongationAtBreak: 4,
            flexuralStrength: 130,
            flexuralModulus: 4500,
            izodImpactStrength: 8
        },
        thermalProps: {
            heatDeflectionTemp: 205
        },
        printSettings: {
            printTempMin: 260,
            printTempMax: 280,
            bedTempMin: 80,
            bedTempMax: 100,
            printSpeed: "30-100",
            fanSpeed: 0,
            enclosureRequired: true
        },
        pricePerKg: 49.99,
        storeLink: "https://us.store.bambulab.com/products/pet-cf",
        tdsLink: "https://us.store.bambulab.com/",
        notes: ""
    },
    {
        id: "sunlu_pla",
        brand: "SUNLU",
        type: "PLA",
        name: "SUNLU PLA",
        description: "Standard PLA offering reliable and easy printing, great for everyday modeling and prototyping.",
        physicalProps: { density: 1.24, meltFlowIndex: "12 (190°C, 2.16kg)", waterAbsorption: 0.5 },
        mechanicalProps: { tensileStrength: 52, elongationAtBreak: 6, flexuralStrength: 75, flexuralModulus: 2500, izodImpactStrength: 4 },
        thermalProps: { heatDeflectionTemp: 52 },
        printSettings: { printTempMin: 200, printTempMax: 230, bedTempMin: 50, bedTempMax: 65, printSpeed: "50-100", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 18.99, storeLink: "https://store.sunlu.com/collections/pla", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_pla_meta",
        brand: "SUNLU",
        type: "PLA",
        name: "SUNLU PLA Meta",
        description: "High-speed printing PLA with much better fluidity and impact resistance, capable of printing beautifully at high speeds.",
        physicalProps: { density: 1.24, meltFlowIndex: "20 (190°C, 2.16kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 65, elongationAtBreak: 15, flexuralStrength: 85, flexuralModulus: 2800, izodImpactStrength: 7.5 },
        thermalProps: { heatDeflectionTemp: 54 },
        printSettings: { printTempMin: 185, printTempMax: 215, bedTempMin: 50, bedTempMax: 65, printSpeed: "100-500", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 19.99, storeLink: "https://store.sunlu.com/collections/pla-meta", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_matte_pla",
        brand: "SUNLU",
        type: "PLA",
        name: "SUNLU Matte PLA",
        description: "Matte PLA with a beautiful non-reflective surface finish that helps hide layer lines.",
        physicalProps: { density: 1.24, meltFlowIndex: "15 (190°C, 2.16kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 45, elongationAtBreak: 8, flexuralStrength: 65, flexuralModulus: 2200, izodImpactStrength: 3.5 },
        thermalProps: { heatDeflectionTemp: 52 },
        printSettings: { printTempMin: 200, printTempMax: 230, bedTempMin: 50, bedTempMax: 65, printSpeed: "50-150", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 19.99, storeLink: "https://store.sunlu.com/collections/matte-pla", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_silk_pla",
        brand: "SUNLU",
        type: "PLA",
        name: "SUNLU Silk PLA",
        description: "PLA blended with elastomers for an ultra-glossy, metallic silk finish.",
        physicalProps: { density: 1.24, meltFlowIndex: "10 (190°C, 2.16kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 35, elongationAtBreak: 5, flexuralStrength: 50, flexuralModulus: 2000, izodImpactStrength: 2.5 },
        thermalProps: { heatDeflectionTemp: 50 },
        printSettings: { printTempMin: 205, printTempMax: 225, bedTempMin: 50, bedTempMax: 65, printSpeed: "40-80", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 21.99, storeLink: "https://store.sunlu.com/collections/silk-pla", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_wood_pla",
        brand: "SUNLU",
        type: "PLA",
        name: "SUNLU Wood PLA",
        description: "PLA filled with real wood fibers for a realistic wood-like appearance and texture.",
        physicalProps: { density: 1.15, meltFlowIndex: "12 (190°C, 2.16kg)", waterAbsorption: 1.0 },
        mechanicalProps: { tensileStrength: 30, elongationAtBreak: 3, flexuralStrength: 45, flexuralModulus: 1800, izodImpactStrength: 2 },
        thermalProps: { heatDeflectionTemp: 50 },
        printSettings: { printTempMin: 200, printTempMax: 220, bedTempMin: 50, bedTempMax: 65, printSpeed: "40-60", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 25.99, storeLink: "https://store.sunlu.com/collections/wood-pla", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_pla_cf",
        brand: "SUNLU",
        type: "PLA-CF",
        name: "SUNLU PLA-CF",
        description: "Carbon fiber reinforced PLA. Superb matte finish, minimal stringing, and higher rigidity.",
        physicalProps: { density: 1.28, meltFlowIndex: "14 (190°C, 2.16kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 60, elongationAtBreak: 4, flexuralStrength: 90, flexuralModulus: 3200, izodImpactStrength: 5 },
        thermalProps: { heatDeflectionTemp: 55 },
        printSettings: { printTempMin: 200, printTempMax: 230, bedTempMin: 50, bedTempMax: 65, printSpeed: "50-100", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 29.99, storeLink: "https://store.sunlu.com/collections/pla-cf", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_petg",
        brand: "SUNLU",
        type: "PETG",
        name: "SUNLU PETG",
        description: "Highly durable and impact-resistant material with excellent chemical resistance.",
        physicalProps: { density: 1.27, meltFlowIndex: "8 (220°C, 2.16kg)", waterAbsorption: 0.2 },
        mechanicalProps: { tensileStrength: 48, elongationAtBreak: 80, flexuralStrength: 65, flexuralModulus: 2000, izodImpactStrength: 8 },
        thermalProps: { heatDeflectionTemp: 68 },
        printSettings: { printTempMin: 220, printTempMax: 250, bedTempMin: 70, bedTempMax: 80, printSpeed: "50-100", fanSpeed: 50, enclosureRequired: false },
        pricePerKg: 17.99, storeLink: "https://store.sunlu.com/collections/petg", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_abs",
        brand: "SUNLU",
        type: "ABS",
        name: "SUNLU ABS",
        description: "Standard ABS for parts that require high temperature resistance and toughness. Can be vapor smoothed.",
        physicalProps: { density: 1.04, meltFlowIndex: "15 (220°C, 10kg)", waterAbsorption: 0.5 },
        mechanicalProps: { tensileStrength: 40, elongationAtBreak: 15, flexuralStrength: 60, flexuralModulus: 2200, izodImpactStrength: 20 },
        thermalProps: { heatDeflectionTemp: 95 },
        printSettings: { printTempMin: 230, printTempMax: 270, bedTempMin: 90, bedTempMax: 110, printSpeed: "50-100", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 17.99, storeLink: "https://store.sunlu.com/collections/abs", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_asa",
        brand: "SUNLU",
        type: "ASA",
        name: "SUNLU ASA",
        description: "UV-resistant ABS alternative perfect for outdoor functional parts.",
        physicalProps: { density: 1.05, meltFlowIndex: "18 (220°C, 10kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 42, elongationAtBreak: 18, flexuralStrength: 65, flexuralModulus: 2300, izodImpactStrength: 18 },
        thermalProps: { heatDeflectionTemp: 95 },
        printSettings: { printTempMin: 240, printTempMax: 270, bedTempMin: 90, bedTempMax: 110, printSpeed: "50-100", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 22.99, storeLink: "https://store.sunlu.com/collections/asa", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_tpu",
        brand: "SUNLU",
        type: "TPU",
        name: "SUNLU TPU",
        description: "Flexible TPU filament with 95A shore hardness. Great elasticity and wear resistance.",
        physicalProps: { density: 1.21, meltFlowIndex: "10 (190°C, 2.16kg)", waterAbsorption: 1.0 },
        mechanicalProps: { tensileStrength: 35, elongationAtBreak: 500, flexuralStrength: 0, flexuralModulus: 0, izodImpactStrength: 0 },
        thermalProps: { heatDeflectionTemp: 55 },
        printSettings: { printTempMin: 200, printTempMax: 230, bedTempMin: 50, bedTempMax: 65, printSpeed: "20-40", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 24.99, storeLink: "https://store.sunlu.com/collections/tpu", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_pa6_cf",
        brand: "SUNLU",
        type: "PA6-CF",
        name: "SUNLU PA6-CF",
        description: "Carbon fiber reinforced Nylon 6. Super stiff, exceptionally strong, and withstands high temps.",
        physicalProps: { density: 1.15, meltFlowIndex: "8 (260°C, 2.16kg)", waterAbsorption: 2.0 },
        mechanicalProps: { tensileStrength: 120, elongationAtBreak: 5, flexuralStrength: 160, flexuralModulus: 5800, izodImpactStrength: 10 },
        thermalProps: { heatDeflectionTemp: 195 },
        printSettings: { printTempMin: 260, printTempMax: 300, bedTempMin: 80, bedTempMax: 100, printSpeed: "40-80", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 49.99, storeLink: "https://store.sunlu.com/collections/engineering-filaments", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_pc",
        brand: "SUNLU",
        type: "PC",
        name: "SUNLU PC",
        description: "Polycarbonate filament designed for maximum toughness, heat resistance, and optical clarity.",
        physicalProps: { density: 1.20, meltFlowIndex: "15 (260°C, 1.2kg)", waterAbsorption: 0.2 },
        mechanicalProps: { tensileStrength: 65, elongationAtBreak: 15, flexuralStrength: 100, flexuralModulus: 2500, izodImpactStrength: 14 },
        thermalProps: { heatDeflectionTemp: 110 },
        printSettings: { printTempMin: 250, printTempMax: 280, bedTempMin: 90, bedTempMax: 110, printSpeed: "40-80", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 29.99, storeLink: "https://store.sunlu.com/collections/engineering-filaments", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_epa",
        brand: "SUNLU",
        type: "Nylon (PA)",
        name: "SUNLU E-PA",
        description: "Easy Nylon designed to be printed with far less warping than traditional PA.",
        physicalProps: { density: 1.12, meltFlowIndex: "12 (260°C, 2.16kg)", waterAbsorption: 2.0 },
        mechanicalProps: { tensileStrength: 55, elongationAtBreak: 150, flexuralStrength: 60, flexuralModulus: 1500, izodImpactStrength: 12 },
        thermalProps: { heatDeflectionTemp: 85 },
        printSettings: { printTempMin: 240, printTempMax: 270, bedTempMin: 80, bedTempMax: 100, printSpeed: "40-80", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 35.99, storeLink: "https://store.sunlu.com/collections/engineering-filaments", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_abs_gf",
        brand: "SUNLU",
        type: "ABS-GF",
        name: "SUNLU ABS-GF",
        description: "ABS reinforced with glass fibers for improved stiffness, reduced shrinkage, and higher heat deflection.",
        physicalProps: { density: 1.10, meltFlowIndex: "10 (220°C, 10kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 50, elongationAtBreak: 8, flexuralStrength: 85, flexuralModulus: 3200, izodImpactStrength: 8 },
        thermalProps: { heatDeflectionTemp: 105 },
        printSettings: { printTempMin: 240, printTempMax: 270, bedTempMin: 90, bedTempMax: 110, printSpeed: "50-100", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 32.99, storeLink: "https://store.sunlu.com/collections/engineering-filaments", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "sunlu_pp",
        brand: "SUNLU",
        type: "PP",
        name: "SUNLU PP",
        description: "Polypropylene filament known for extreme chemical resistance and fatigue resistance (living hinges).",
        physicalProps: { density: 0.90, meltFlowIndex: "8 (230°C, 2.16kg)", waterAbsorption: 0.05 },
        mechanicalProps: { tensileStrength: 30, elongationAtBreak: 200, flexuralStrength: 40, flexuralModulus: 1200, izodImpactStrength: 10 },
        thermalProps: { heatDeflectionTemp: 60 },
        printSettings: { printTempMin: 220, printTempMax: 250, bedTempMin: 80, bedTempMax: 100, printSpeed: "30-60", fanSpeed: 50, enclosureRequired: true },
        pricePerKg: 28.99, storeLink: "https://store.sunlu.com/collections/engineering-filaments", tdsLink: "https://store.sunlu.com/", notes: ""
    },
    {
        id: "poly_polylite_pla",
        brand: "Polymaker",
        type: "PLA",
        name: "PolyLite PLA",
        description: "Premium PLA designed for reliable printing, consistent extrusion, and high rigidity.",
        physicalProps: { density: 1.22, meltFlowIndex: "7 (190°C, 2.16kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 46, elongationAtBreak: 15, flexuralStrength: 85, flexuralModulus: 3100, izodImpactStrength: 3 },
        thermalProps: { heatDeflectionTemp: 61 },
        printSettings: { printTempMin: 190, printTempMax: 230, bedTempMin: 40, bedTempMax: 60, printSpeed: "40-60", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 24.99, storeLink: "https://us.polymaker.com/products/polylite-pla", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polylite_petg",
        brand: "Polymaker",
        type: "PETG",
        name: "PolyLite PETG",
        description: "Highly balanced PETG offering toughness, heat resistance, and easy printing.",
        physicalProps: { density: 1.25, meltFlowIndex: "10 (240°C, 1.2kg)", waterAbsorption: 0.2 },
        mechanicalProps: { tensileStrength: 32, elongationAtBreak: 100, flexuralStrength: 60, flexuralModulus: 2000, izodImpactStrength: 6 },
        thermalProps: { heatDeflectionTemp: 74 },
        printSettings: { printTempMin: 230, printTempMax: 240, bedTempMin: 70, bedTempMax: 80, printSpeed: "30-50", fanSpeed: 50, enclosureRequired: false },
        pricePerKg: 24.99, storeLink: "https://us.polymaker.com/products/polylite-petg", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polylite_abs",
        brand: "Polymaker",
        type: "ABS",
        name: "PolyLite ABS",
        description: "A specialty ABS polymerized specifically for 3D printing. Features significantly reduced volatile organic compounds (VOCs).",
        physicalProps: { density: 1.05, meltFlowIndex: "12 (220°C, 10kg)", waterAbsorption: 0.5 },
        mechanicalProps: { tensileStrength: 33, elongationAtBreak: 10, flexuralStrength: 58, flexuralModulus: 2100, izodImpactStrength: 21 },
        thermalProps: { heatDeflectionTemp: 101 },
        printSettings: { printTempMin: 245, printTempMax: 265, bedTempMin: 90, bedTempMax: 100, printSpeed: "40-60", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 24.99, storeLink: "https://us.polymaker.com/products/polylite-abs", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polylite_asa",
        brand: "Polymaker",
        type: "ASA",
        name: "PolyLite ASA",
        description: "An alternative to ABS with improved weather and UV resistance. Excellent for outdoor applications.",
        physicalProps: { density: 1.06, meltFlowIndex: "15 (220°C, 10kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 30, elongationAtBreak: 12, flexuralStrength: 55, flexuralModulus: 2000, izodImpactStrength: 16 },
        thermalProps: { heatDeflectionTemp: 98 },
        printSettings: { printTempMin: 240, printTempMax: 260, bedTempMin: 75, bedTempMax: 95, printSpeed: "40-60", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 29.99, storeLink: "https://us.polymaker.com/products/polylite-asa", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polymax_pla",
        brand: "Polymaker",
        type: "PLA",
        name: "PolyMax PLA",
        description: "An advanced 3D printing filament featuring Polymaker's Nano-reinforcement technology for excellent mechanical properties.",
        physicalProps: { density: 1.20, meltFlowIndex: "8 (190°C, 2.16kg)", waterAbsorption: 0.4 },
        mechanicalProps: { tensileStrength: 40, elongationAtBreak: 25, flexuralStrength: 65, flexuralModulus: 2500, izodImpactStrength: 15 },
        thermalProps: { heatDeflectionTemp: 60 },
        printSettings: { printTempMin: 190, printTempMax: 230, bedTempMin: 40, bedTempMax: 60, printSpeed: "40-60", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 29.99, storeLink: "https://us.polymaker.com/products/polymax-pla", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polymax_pc",
        brand: "Polymaker",
        type: "PC",
        name: "PolyMax PC",
        description: "An engineered PC filament offering outstanding toughness and heat resistance without the difficulty of standard PC printing.",
        physicalProps: { density: 1.19, meltFlowIndex: "12 (260°C, 1.2kg)", waterAbsorption: 0.2 },
        mechanicalProps: { tensileStrength: 60, elongationAtBreak: 15, flexuralStrength: 95, flexuralModulus: 2400, izodImpactStrength: 25 },
        thermalProps: { heatDeflectionTemp: 113 },
        printSettings: { printTempMin: 250, printTempMax: 270, bedTempMin: 90, bedTempMax: 105, printSpeed: "30-50", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 39.99, storeLink: "https://us.polymaker.com/products/polymax-pc", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polyflex_tpu95",
        brand: "Polymaker",
        type: "TPU",
        name: "PolyFlex TPU95",
        description: "A highly flexible yet easy to print TPU with a Shore A hardness of 95.",
        physicalProps: { density: 1.20, meltFlowIndex: "10 (190°C, 2.16kg)", waterAbsorption: 1.0 },
        mechanicalProps: { tensileStrength: 29, elongationAtBreak: 400, flexuralStrength: 0, flexuralModulus: 0, izodImpactStrength: 0 },
        thermalProps: { heatDeflectionTemp: 55 },
        printSettings: { printTempMin: 210, printTempMax: 230, bedTempMin: 25, bedTempMax: 60, printSpeed: "20-40", fanSpeed: 100, enclosureRequired: false },
        pricePerKg: 44.99, storeLink: "https://us.polymaker.com/products/polyflex-tpu95", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polymide_pa6_cf",
        brand: "Polymaker",
        type: "PA6-CF",
        name: "PolyMide PA6-CF",
        description: "Carbon fiber reinforced PA6. Very high stiffness, strength, and an extreme heat deflection temperature.",
        physicalProps: { density: 1.17, meltFlowIndex: "8 (260°C, 2.16kg)", waterAbsorption: 2.0 },
        mechanicalProps: { tensileStrength: 105, elongationAtBreak: 5, flexuralStrength: 140, flexuralModulus: 6200, izodImpactStrength: 15 },
        thermalProps: { heatDeflectionTemp: 215 },
        printSettings: { printTempMin: 280, printTempMax: 300, bedTempMin: 25, bedTempMax: 50, printSpeed: "30-60", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 59.99, storeLink: "https://us.polymaker.com/products/polymide-pa6-cf", tdsLink: "https://us.polymaker.com/", notes: ""
    },
    {
        id: "poly_polymide_pa12_cf",
        brand: "Polymaker",
        type: "PA12-CF",
        name: "PolyMide PA12-CF",
        description: "Carbon fiber reinforced PA12. Features exceptional dimensional stability, much lower moisture absorption than PA6, and easy printing.",
        physicalProps: { density: 1.05, meltFlowIndex: "10 (260°C, 2.16kg)", waterAbsorption: 0.5 },
        mechanicalProps: { tensileStrength: 72, elongationAtBreak: 6, flexuralStrength: 100, flexuralModulus: 3800, izodImpactStrength: 12 },
        thermalProps: { heatDeflectionTemp: 131 },
        printSettings: { printTempMin: 260, printTempMax: 300, bedTempMin: 25, bedTempMax: 50, printSpeed: "30-60", fanSpeed: 0, enclosureRequired: true },
        pricePerKg: 69.99, storeLink: "https://us.polymaker.com/products/polymide-pa12-cf", tdsLink: "https://us.polymaker.com/", notes: ""
    }
];
