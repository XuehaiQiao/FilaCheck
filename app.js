document.addEventListener('DOMContentLoaded', () => {
    // State
    let filaments = [...filamentsData];
    let activeFilters = {
        search: '',
        brands: [],
        types: [],
        bedTempRange: 'all', // all, low, medium, high
        minHdt: 40,
        minTensile: 20,
        minFlexural: 0,
        maxPrice: 100,
        sortBy: 'name_asc'
    };
    let selectedForCompare = new Set(); // Store filament IDs
    let compareCharts = [];

    // DOM Elements
    const grid = document.getElementById('filamentGrid');
    const resultsCount = document.getElementById('resultsCount');
    const searchInput = document.getElementById('searchInput');
    const brandFiltersContainer = document.getElementById('brandFilters');
    const typeFiltersContainer = document.getElementById('typeFilters');
    const autoCompareBtn = document.getElementById('autoCompareBtn');
    
    // Filter Elements
    const bedTempRadios = document.querySelectorAll('input[name="bedTempRange"]');
    const hdtFilter = document.getElementById('hdtFilter');
    const hdtFilterVal = document.getElementById('hdtFilterVal');
    const tensileFilter = document.getElementById('tensileFilter');
    const tensileFilterVal = document.getElementById('tensileFilterVal');
    const flexuralFilter = document.getElementById('flexuralFilter');
    const flexuralFilterVal = document.getElementById('flexuralFilterVal');
    const priceFilter = document.getElementById('priceFilter');
    const priceFilterVal = document.getElementById('priceFilterVal');
    const resetFiltersBtn = document.getElementById('resetFilters');
    const sortSelect = document.getElementById('sortSelect');
    const themeToggle = document.getElementById('themeToggle');
    
    // Details Modal Elements
    const modal = document.getElementById('detailsModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalBody = document.getElementById('modalBody');

    // Compare Elements
    const compareBar = document.getElementById('compareBar');
    const compareCountText = document.getElementById('compareCountText');
    const clearCompareBtn = document.getElementById('clearCompareBtn');
    const openCompareBtn = document.getElementById('openCompareBtn');
    const compareModalOverlay = document.getElementById('compareModalOverlay');
    const closeCompareModal = document.getElementById('closeCompareModal');
    const compareTableContainer = document.getElementById('compareTableContainer');

    // Initialize
    function init() {
        initTheme();
        populateFilters();
        loadNotesFromStorage();
        applyFilters();
        setupEventListeners();
    }

    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.body.setAttribute('data-theme', 'dark');
            if (themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    }

    // Load user notes from localStorage
    function loadNotesFromStorage() {
        filaments.forEach(fil => {
            const savedNote = localStorage.getItem(`note_${fil.id}`);
            if (savedNote !== null) {
                fil.notes = savedNote;
            }
        });
    }

    // Extract unique values for filters
    function populateFilters() {
        const brands = [...new Set(filaments.map(f => f.brand))].sort();
        const types = [...new Set(filaments.map(f => f.type))].sort();

        brands.forEach(brand => {
            brandFiltersContainer.innerHTML += `
                <label class="checkbox-item">
                    <input type="checkbox" value="${brand}" class="brand-cb">
                    ${brand}
                </label>
            `;
        });

        types.forEach(type => {
            typeFiltersContainer.innerHTML += `
                <label class="checkbox-item">
                    <input type="checkbox" value="${type}" class="type-cb">
                    ${type}
                </label>
            `;
        });
    }

    // Event Listeners
    function setupEventListeners() {
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.body.getAttribute('data-theme');
                if (currentTheme === 'dark') {
                    document.body.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                    themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
                } else {
                    document.body.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                    themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
                }
                
                // Update chart colors if they exist
                if (compareCharts && compareCharts.length > 0) {
                    const isDark = currentTheme !== 'dark'; // It just toggled
                    const textColor = isDark ? '#e5e7eb' : '#4b5563';
                    const gridColor = isDark ? '#374151' : '#e5e7eb';
                    compareCharts.forEach(chart => {
                        chart.options.scales.r.angleLines.color = gridColor;
                        chart.options.scales.r.grid.color = gridColor;
                        chart.options.scales.r.pointLabels.color = textColor;
                        chart.options.plugins.legend.labels.color = textColor;
                        chart.update();
                    });
                }
            });
        }

        // Search
        searchInput.addEventListener('input', (e) => {
            activeFilters.search = e.target.value.toLowerCase();
            applyFilters();
        });

        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                activeFilters.sortBy = e.target.value;
                applyFilters();
            });
        }

        // Brands
        brandFiltersContainer.addEventListener('change', () => {
            activeFilters.brands = Array.from(document.querySelectorAll('.brand-cb:checked')).map(cb => cb.value);
            applyFilters();
        });

        // Types & Auto Compare Button
        typeFiltersContainer.addEventListener('change', () => {
            activeFilters.types = Array.from(document.querySelectorAll('.type-cb:checked')).map(cb => cb.value);
            
            // Show Auto-Compare button if exactly 1 type is selected
            if (activeFilters.types.length === 1) {
                autoCompareBtn.style.display = 'inline-flex';
                autoCompareBtn.innerHTML = `<i class="fa-solid fa-code-compare"></i> Compare all ${activeFilters.types[0]}`;
            } else {
                autoCompareBtn.style.display = 'none';
            }
            
            applyFilters();
        });

        // Auto Compare Brands of same Material
        autoCompareBtn.addEventListener('click', () => {
            if (activeFilters.types.length === 1) {
                const targetType = activeFilters.types[0];
                const matchingFilaments = filaments.filter(f => f.type === targetType);
                
                selectedForCompare.clear();
                matchingFilaments.forEach(f => selectedForCompare.add(f.id));
                
                updateCompareBar();
                applyFilters(); // Refresh UI selection state and maintain sort
                openCompareModal();
            }
        });

        // Bed Temp Radios
        bedTempRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                activeFilters.bedTempRange = e.target.value;
                applyFilters();
            });
        });

        // Sliders
        hdtFilter.addEventListener('input', (e) => {
            activeFilters.minHdt = parseInt(e.target.value);
            hdtFilterVal.textContent = activeFilters.minHdt;
            applyFilters();
        });

        tensileFilter.addEventListener('input', (e) => {
            activeFilters.minTensile = parseInt(e.target.value);
            tensileFilterVal.textContent = activeFilters.minTensile;
            applyFilters();
        });

        flexuralFilter.addEventListener('input', (e) => {
            activeFilters.minFlexural = parseInt(e.target.value);
            flexuralFilterVal.textContent = activeFilters.minFlexural;
            applyFilters();
        });

        if (priceFilter) {
            priceFilter.addEventListener('input', (e) => {
                activeFilters.maxPrice = parseInt(e.target.value);
                priceFilterVal.textContent = activeFilters.maxPrice;
                applyFilters();
            });
        }

        resetFiltersBtn.addEventListener('click', resetFilters);
        
        // Modals
        closeModalBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

        closeCompareModal.addEventListener('click', closeCompareModalFunc);
        compareModalOverlay.addEventListener('click', (e) => { if (e.target === compareModalOverlay) closeCompareModalFunc(); });

        // Compare Bar actions
        clearCompareBtn.addEventListener('click', () => {
            selectedForCompare.clear();
            updateCompareBar();
            applyFilters();
        });

        openCompareBtn.addEventListener('click', openCompareModal);
    }

    // Filter Logic
    function getFilteredFilaments() {
        return filaments.filter(f => {
            // Search filter
            const matchesSearch = !activeFilters.search || 
                                f.name.toLowerCase().includes(activeFilters.search) || 
                                f.type.toLowerCase().includes(activeFilters.search) ||
                                f.brand.toLowerCase().includes(activeFilters.search);
            
            // Checkbox filters
            const matchesBrand = activeFilters.brands.length === 0 || activeFilters.brands.includes(f.brand);
            const matchesType = activeFilters.types.length === 0 || activeFilters.types.includes(f.type);
            
            // Bed Temp Radio logic
            let matchesBedTemp = true;
            if (activeFilters.bedTempRange === 'low') {
                matchesBedTemp = f.printSettings.bedTempMin < 80;
            } else if (activeFilters.bedTempRange === 'medium') {
                matchesBedTemp = f.printSettings.bedTempMin >= 80 && f.printSettings.bedTempMin <= 100;
            } else if (activeFilters.bedTempRange === 'high') {
                matchesBedTemp = f.printSettings.bedTempMin > 100;
            }

            // Sliders logic
            const matchesHdt = (f.thermalProps?.heatDeflectionTemp || 0) >= activeFilters.minHdt;
            const matchesTensile = (f.mechanicalProps?.tensileStrength || 0) >= activeFilters.minTensile;
            const matchesFlexural = (f.mechanicalProps?.flexuralStrength || 0) >= activeFilters.minFlexural;
            const matchesPrice = (f.pricePerKg || 0) <= activeFilters.maxPrice;

            return matchesSearch && matchesBrand && matchesType && matchesBedTemp && matchesHdt && matchesTensile && matchesFlexural && matchesPrice;
        });
    }

    function applyFilters() {
        let filtered = getFilteredFilaments();
        
        filtered.sort((a, b) => {
            switch (activeFilters.sortBy) {
                case 'name_asc': return a.name.localeCompare(b.name);
                case 'name_desc': return b.name.localeCompare(a.name);
                case 'tensile_desc': return (b.mechanicalProps?.tensileStrength || 0) - (a.mechanicalProps?.tensileStrength || 0);
                case 'hdt_desc': return (b.thermalProps?.heatDeflectionTemp || 0) - (a.thermalProps?.heatDeflectionTemp || 0);
                case 'price_asc': return (a.pricePerKg || Infinity) - (b.pricePerKg || Infinity);
                case 'price_desc': return (b.pricePerKg || 0) - (a.pricePerKg || 0);
                default: return 0;
            }
        });

        renderCards(filtered);
    }

    function resetFilters() {
        searchInput.value = '';
        activeFilters.search = '';
        
        document.querySelectorAll('.brand-cb, .type-cb').forEach(cb => cb.checked = false);
        activeFilters.brands = [];
        activeFilters.types = [];
        autoCompareBtn.style.display = 'none';
        
        document.querySelector('input[name="bedTempRange"][value="all"]').checked = true;
        activeFilters.bedTempRange = 'all';

        hdtFilter.value = 40;
        activeFilters.minHdt = 40;
        hdtFilterVal.textContent = "40";

        tensileFilter.value = 20;
        activeFilters.minTensile = 20;
        tensileFilterVal.textContent = "20";

        flexuralFilter.value = 0;
        activeFilters.minFlexural = 0;
        flexuralFilterVal.textContent = "0";

        if (priceFilter) {
            priceFilter.value = 100;
            activeFilters.maxPrice = 100;
            priceFilterVal.textContent = "100";
        }

        if (sortSelect) {
            sortSelect.value = "name_asc";
            activeFilters.sortBy = "name_asc";
        }

        applyFilters();
    }

    // Compare Bar Logic
    function updateCompareBar() {
        if (selectedForCompare.size > 0) {
            compareBar.classList.add('active');
            compareCountText.textContent = `${selectedForCompare.size} filament${selectedForCompare.size > 1 ? 's' : ''} selected for comparison`;
            openCompareBtn.disabled = selectedForCompare.size < 2;
            openCompareBtn.style.opacity = selectedForCompare.size < 2 ? '0.5' : '1';
        } else {
            compareBar.classList.remove('active');
        }
    }

    function toggleCompareSelection(e, filId) {
        e.stopPropagation(); // prevent card click
        if (selectedForCompare.has(filId)) {
            selectedForCompare.delete(filId);
        } else {
            selectedForCompare.add(filId);
        }
        updateCompareBar();
        applyFilters(); // refresh classes and maintain sort
    }

    // Rendering Cards
    function renderCards(data = filaments) {
        grid.innerHTML = '';
        resultsCount.textContent = `Showing ${data.length} filaments`;

        if (data.length === 0) {
            grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 2rem;">No filaments match your criteria.</div>';
            return;
        }

        data.forEach(fil => {
            const isSelected = selectedForCompare.has(fil.id);
            const card = document.createElement('div');
            card.className = `filament-card glass-panel ${isSelected ? 'selected-for-compare' : ''}`;
            
            // Stop propagation on the checkbox wrapper so clicking it doesn't open the modal
            card.innerHTML = `
                <div class="card-header">
                    <span class="card-badge">${fil.type}</span>
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <span style="color: var(--text-secondary); font-size: 0.85rem;">${fil.brand}</span>
                        <div class="compare-checkbox-wrapper" title="Compare">
                            <input type="checkbox" class="compare-cb" ${isSelected ? 'checked' : ''} id="cb_${fil.id}">
                        </div>
                    </div>
                </div>
                <h3 class="card-title">${fil.name}</h3>
                <p class="card-desc">${fil.description.substring(0, 90)}${fil.description.length > 90 ? '...' : ''}</p>
                <div class="card-stats">
                    <div class="stat-item">
                        <span class="stat-label">HDT</span>
                        <span class="stat-value">${fil.thermalProps?.heatDeflectionTemp || 'N/A'}°C</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Tensile</span>
                        <span class="stat-value">${fil.mechanicalProps?.tensileStrength || 'N/A'} MPa</span>
                    </div>
                    <div class="stat-item" style="grid-column: 1/-1; border-top: 1px solid var(--border-color); padding-top: 0.5rem;">
                        <span class="stat-label">Est. Price</span>
                        <span class="stat-value" style="color: var(--success-text);">$${fil.pricePerKg || 'N/A'} / kg</span>
                    </div>
                </div>
            `;
            
            // Add listener to checkbox specifically
            const cb = card.querySelector(`#cb_${fil.id}`);
            cb.addEventListener('click', (e) => toggleCompareSelection(e, fil.id));

            card.addEventListener('click', () => openModal(fil));
            grid.appendChild(card);
        });
    }

    // Details Modal Logic
    function openModal(fil) {
        modalBody.innerHTML = `
            <div class="modal-header-info">
                <span class="card-badge mb-2 d-inline-block">${fil.type}</span>
                <span style="color: var(--text-secondary); margin-left: 0.5rem; font-size: 0.9rem;">${fil.brand}</span>
                <h2 class="modal-title">${fil.name}</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">${fil.description}</p>
                <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                    ${fil.storeLink ? `<a href="${fil.storeLink}" target="_blank" class="btn-primary">
                        <i class="fa-solid fa-cart-shopping"></i> Buy Now ($${fil.pricePerKg || 'N/A'})
                    </a>` : ''}
                    <a href="${fil.tdsLink}" target="_blank" class="btn-secondary">
                        <i class="fa-solid fa-file-pdf"></i> View Official TDS
                    </a>
                </div>
            </div>

            <div class="modal-grid">
                <!-- Physical Properties -->
                <div class="props-section">
                    <h4><i class="fa-solid fa-weight-hanging"></i> Physical</h4>
                    <ul class="props-list">
                        <li><span>Density</span> <span>${fil.physicalProps?.density || 'N/A'} g/cm³</span></li>
                        <li><span>Melt Flow Index</span> <span>${fil.physicalProps?.meltFlowIndex || 'N/A'}</span></li>
                        <li><span>Water Absorption</span> <span>${fil.physicalProps?.waterAbsorption !== undefined ? fil.physicalProps.waterAbsorption + '%' : 'N/A'}</span></li>
                    </ul>
                </div>

                <!-- Mechanical & Thermal Properties -->
                <div class="props-section">
                    <h4><i class="fa-solid fa-cogs"></i> Mechanical & Thermal</h4>
                    <ul class="props-list">
                        <li><span>Tensile Strength</span> <span>${fil.mechanicalProps?.tensileStrength || 'N/A'} MPa</span></li>
                        <li><span>Elongation at Break</span> <span>${fil.mechanicalProps?.elongationAtBreak || 'N/A'} %</span></li>
                        <li><span>Flexural Strength</span> <span>${fil.mechanicalProps?.flexuralStrength || 'N/A'} MPa</span></li>
                        <li><span>Flexural Modulus</span> <span>${fil.mechanicalProps?.flexuralModulus || 'N/A'} MPa</span></li>
                        <li><span>Heat Deflection Temp</span> <span>${fil.thermalProps?.heatDeflectionTemp || 'N/A'} °C</span></li>
                    </ul>
                </div>

                <!-- Print Settings -->
                <div class="props-section">
                    <h4><i class="fa-solid fa-temperature-half"></i> Print Settings</h4>
                    <ul class="props-list">
                        <li><span>Nozzle Temp</span> <span>${fil.printSettings?.printTempMin} - ${fil.printSettings?.printTempMax} °C</span></li>
                        <li><span>Bed Temp</span> <span>${fil.printSettings?.bedTempMin} - ${fil.printSettings?.bedTempMax} °C</span></li>
                        <li><span>Print Speed</span> <span>${fil.printSettings?.printSpeed || 'N/A'} mm/s</span></li>
                        <li><span>Fan Speed</span> <span>${fil.printSettings?.fanSpeed !== undefined ? fil.printSettings.fanSpeed + '%' : 'N/A'}</span></li>
                        <li><span>Enclosure</span> <span>${fil.printSettings?.enclosureRequired ? '<span style="color: #ef4444">Required</span>' : '<span style="color: #22c55e">Not Required</span>'}</span></li>
                    </ul>
                </div>
            </div>

            <!-- User Notes -->
            <div class="notes-section">
                <h4><i class="fa-solid fa-pen-to-square"></i> My Notes</h4>
                <textarea class="notes-textarea" id="noteInput_${fil.id}" placeholder="Add your personal printing notes, specific settings, or observations for this filament here...">${fil.notes}</textarea>
                <div style="display: flex; align-items: center; margin-top: 0.5rem;">
                    <button class="btn-primary" id="saveNoteBtn_${fil.id}">
                        <i class="fa-solid fa-save"></i> Save Notes
                    </button>
                    <span id="saveStatus_${fil.id}" style="margin-left: 1rem; color: var(--success-text); opacity: 0; transition: opacity 0.3s; font-size: 0.9rem; font-weight: 500;">Saved successfully!</span>
                </div>
            </div>
        `;

        // Save Note Logic
        const saveBtn = document.getElementById(`saveNoteBtn_${fil.id}`);
        const noteInput = document.getElementById(`noteInput_${fil.id}`);
        const saveStatus = document.getElementById(`saveStatus_${fil.id}`);

        saveBtn.addEventListener('click', () => {
            const newNote = noteInput.value;
            fil.notes = newNote;
            localStorage.setItem(`note_${fil.id}`, newNote);
            
            // Show saved status
            saveStatus.style.opacity = '1';
            setTimeout(() => {
                saveStatus.style.opacity = '0';
            }, 2000);
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Compare Modal Logic
    function openCompareModal() {
        if (selectedForCompare.size < 2) return;

        const selectedFils = filaments.filter(f => selectedForCompare.has(f.id));
        
        let tableHTML = `
            <table class="compare-table">
                <thead>
                    <tr>
                        <th class="feature-col">Feature</th>
                        ${selectedFils.map(f => `<th>
                            <div style="font-size: 0.8rem; font-weight: normal; color: var(--text-secondary);">${f.brand}</div>
                            <div style="font-size: 1.1rem; color: var(--text-primary);">${f.type}</div>
                        </th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <!-- Basic Info -->
                    <tr>
                        <td class="feature-col">Name</td>
                        ${selectedFils.map(f => `<td>${f.name}</td>`).join('')}
                    </tr>
                    
                    <!-- Physical Props -->
                    <tr><td colspan="${selectedFils.length + 1}" style="background: #f1f5f9; font-weight: 600; font-size: 0.85rem; text-transform: uppercase;">Physical Properties</td></tr>
                    <tr>
                        <td class="feature-col">Density (g/cm³)</td>
                        ${selectedFils.map(f => `<td>${f.physicalProps?.density || '-'}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">Melt Flow Index</td>
                        ${selectedFils.map(f => `<td>${f.physicalProps?.meltFlowIndex || '-'}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">Water Absorption (%)</td>
                        ${selectedFils.map(f => `<td>${f.physicalProps?.waterAbsorption !== undefined ? f.physicalProps.waterAbsorption : '-'}</td>`).join('')}
                    </tr>

                    <!-- Mechanical & Thermal Props -->
                    <tr><td colspan="${selectedFils.length + 1}" style="background: #f1f5f9; font-weight: 600; font-size: 0.85rem; text-transform: uppercase;">Mechanical & Thermal</td></tr>
                    <tr>
                        <td class="feature-col">Heat Deflection Temp (°C)</td>
                        ${selectedFils.map(f => `<td><strong>${f.thermalProps?.heatDeflectionTemp || '-'}</strong></td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">Tensile Strength (MPa)</td>
                        ${selectedFils.map(f => `<td><strong>${f.mechanicalProps?.tensileStrength || '-'}</strong></td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">Elongation at Break (%)</td>
                        ${selectedFils.map(f => `<td>${f.mechanicalProps?.elongationAtBreak || '-'}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">Flexural Strength (MPa)</td>
                        ${selectedFils.map(f => `<td>${f.mechanicalProps?.flexuralStrength || '-'}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">IZOD Impact (kJ/m²)</td>
                        ${selectedFils.map(f => `<td>${f.mechanicalProps?.izodImpactStrength || '-'}</td>`).join('')}
                    </tr>

                    <!-- Print Settings -->
                    <tr><td colspan="${selectedFils.length + 1}" style="background: #f1f5f9; font-weight: 600; font-size: 0.85rem; text-transform: uppercase;">Print Settings</td></tr>
                    <tr>
                        <td class="feature-col">Print Temp (°C)</td>
                        ${selectedFils.map(f => `<td>${f.printSettings?.printTempMin} - ${f.printSettings?.printTempMax}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">Bed Temp (°C)</td>
                        ${selectedFils.map(f => `<td>${f.printSettings?.bedTempMin} - ${f.printSettings?.bedTempMax}</td>`).join('')}
                    </tr>
                    <tr>
                        <td class="feature-col">Enclosure</td>
                        ${selectedFils.map(f => `<td>${f.printSettings?.enclosureRequired ? 'Required' : 'No'}</td>`).join('')}
                    </tr>
                </tbody>
            </table>
        `;

        compareTableContainer.innerHTML = tableHTML;
        compareModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        renderCompareChart(selectedFils);
    }

    function renderCompareChart(fils) {
        const container = document.getElementById('compareChartContainer');
        if (!container) return;

        if (fils.length === 0) {
            container.style.display = 'none';
            return;
        }

        container.style.display = 'grid';

        if (compareCharts && compareCharts.length > 0) {
            compareCharts.forEach(c => c.destroy());
            compareCharts = [];
        }

        const colors = [
            'rgba(37, 99, 235, 0.5)', 'rgba(220, 38, 38, 0.5)', 'rgba(22, 163, 74, 0.5)',
            'rgba(217, 119, 6, 0.5)', 'rgba(147, 51, 234, 0.5)', 'rgba(14, 116, 144, 0.5)'
        ];
        
        const borderColors = [
            'rgb(37, 99, 235)', 'rgb(220, 38, 38)', 'rgb(22, 163, 74)',
            'rgb(217, 119, 6)', 'rgb(147, 51, 234)', 'rgb(14, 116, 144)'
        ];

        const isDarkMode = document.body.getAttribute('data-theme') === 'dark';
        const textColor = isDarkMode ? '#e5e7eb' : '#4b5563';
        const gridColor = isDarkMode ? '#374151' : '#e5e7eb';

        function createChart(ctxId, labels, dataExtractor) {
            const ctx = document.getElementById(ctxId);
            if (!ctx) return;

            const datasets = fils.map((f, i) => {
                return {
                    label: f.name,
                    data: dataExtractor(f),
                    backgroundColor: colors[i % colors.length],
                    borderColor: borderColors[i % borderColors.length],
                    pointBackgroundColor: borderColors[i % borderColors.length],
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: borderColors[i % borderColors.length]
                };
            });

            const chart = new Chart(ctx, {
                type: 'radar',
                data: { labels, datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            angleLines: { color: gridColor },
                            grid: { color: gridColor },
                            pointLabels: { color: textColor, font: { size: 10 } },
                            ticks: { display: false, maxTicksLimit: 5 }
                        }
                    },
                    plugins: {
                        legend: { position: 'bottom', labels: { color: textColor, font: { size: 10 } } }
                    }
                }
            });
            compareCharts.push(chart);
        }

        // 1. Mechanical
        const mechLabels = ['HDT (°C)', 'Tensile (MPa)', 'Flexural (MPa)', 'Elongation (%)', 'Izod Impact'];
        const mechExtract = (f) => [
            f.thermalProps?.heatDeflectionTemp || 0,
            f.mechanicalProps?.tensileStrength || 0,
            f.mechanicalProps?.flexuralStrength || 0,
            Math.min(f.mechanicalProps?.elongationAtBreak || 0, 100),
            f.mechanicalProps?.izodImpactStrength || 0
        ];
        createChart('mechanicalChart', mechLabels, mechExtract);

        // 2. Physical
        const physLabels = ['Density (g/cm³)', 'Water Abs. (%)', 'Melt Flow (g/10m)'];
        const physExtract = (f) => [
            f.physicalProps?.density || 0,
            f.physicalProps?.waterAbsorption || 0,
            parseFloat(f.physicalProps?.meltFlowIndex) || 0
        ];
        createChart('physicalChart', physLabels, physExtract);

        // 3. Print Settings
        const printLabels = ['Print Temp (°C)', 'Bed Temp (°C)', 'Print Speed (mm/s)', 'Fan Speed (%)'];
        const printExtract = (f) => {
            const ptAvg = ((f.printSettings?.printTempMin || 0) + (f.printSettings?.printTempMax || 0)) / 2;
            const btAvg = ((f.printSettings?.bedTempMin || 0) + (f.printSettings?.bedTempMax || 0)) / 2;
            let psAvg = 0;
            if (f.printSettings?.printSpeed) {
                const parts = f.printSettings.printSpeed.toString().split('-');
                if (parts.length === 2) {
                    psAvg = (parseInt(parts[0]) + parseInt(parts[1])) / 2;
                } else {
                    psAvg = parseInt(parts[0]) || 0;
                }
            }
            return [ptAvg, btAvg, psAvg, f.printSettings?.fanSpeed || 0];
        };
        createChart('printSettingsChart', printLabels, printExtract);
    }

    function closeCompareModalFunc() {
        compareModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Run
    init();
});
