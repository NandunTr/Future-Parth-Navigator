// admin.js - Core logic for the Future Parth Admin Dashboard

document.addEventListener('DOMContentLoaded', () => {
    // Basic Elements
    const loginOverlay = document.getElementById('admin-login-overlay');
    const loginForm = document.getElementById('admin-login-form');
    const loginError = document.getElementById('login-error');
    const adminApp = document.getElementById('admin-app');
    const logoutBtn = document.getElementById('logout-btn');

    // View Management Elements
    const navItems = document.querySelectorAll('.nav-item');
    const adminViews = document.querySelectorAll('.admin-view');
    const viewTitle = document.getElementById('view-title');

    // Stats Elements
    const statTotalDegrees = document.getElementById('stat-total-degrees');
    const statActiveStreams = document.getElementById('stat-active-streams');

    // Data Table Elements
    const degreesTableBody = document.getElementById('degrees-table-body');
    const addDegreeForm = document.getElementById('add-degree-form');

    // Dynamic Form Elements
    const addModuleBtn = document.getElementById('add-module-btn');
    const modulesContainer = document.getElementById('modules-container');
    const addAssessmentBtn = document.getElementById('add-assessment-btn');
    const assessmentsContainer = document.getElementById('assessments-container');

    // ----- INITIALIZATION & AUTHENTICATION -----

    // Check if already authenticated this session
    if (sessionStorage.getItem('futureParthAdmin') === 'true') {
        unlockDashboard();
    }

    // Login Form Submit
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('admin-user').value;
        const pass = document.getElementById('admin-pass').value;

        if (user === 'admin' && pass === '1234') {
            sessionStorage.setItem('futureParthAdmin', 'true');
            unlockDashboard();
        } else {
            loginError.style.display = 'block';
            // Simple shake animation
            loginForm.parentElement.style.transform = 'translateX(10px)';
            setTimeout(() => loginForm.parentElement.style.transform = 'translateX(-10px)', 100);
            setTimeout(() => loginForm.parentElement.style.transform = 'translateX(10px)', 200);
            setTimeout(() => loginForm.parentElement.style.transform = 'translateX(0)', 300);
        }
    });

    // Logout
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('futureParthAdmin');
        adminApp.classList.add('hidden');
        loginOverlay.style.display = 'flex';
        document.getElementById('admin-pass').value = '';
    });

    function unlockDashboard() {
        loginOverlay.style.display = 'none';
        adminApp.classList.remove('hidden');
        loadDashboardData();
    }

    // ----- NAVIGATION LOGIC -----

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.id === 'logout-btn') return;
            e.preventDefault();

            // Update Active Nav State
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update View Title
            viewTitle.textContent = item.textContent.trim();

            // Hide all views, show target view
            const targetViewId = item.getAttribute('data-view');
            adminViews.forEach(view => view.classList.remove('active'));
            document.getElementById(`view-${targetViewId}`).classList.add('active');

            // Refresh data if opening management tables
            if (targetViewId === 'manage-degrees') {
                renderDegreesTable();
            }
        });
    });

    // ----- DATA MANAGEMENT & CRUD -----

    // Retrieve the master data array (from localStorage or default data.js)
    function getMasterData() {
        const stored = localStorage.getItem('futureParthData');
        if (stored) {
            return JSON.parse(stored);
        }
        // Fallback to the hardcoded `degreeData` array loaded from data.js
        return degreeData || [];
    }

    // Save the master data array to localStorage
    function saveMasterData(dataArray) {
        localStorage.setItem('futureParthData', JSON.stringify(dataArray));
    }

    // Load Overview Stats
    function loadDashboardData() {
        const data = getMasterData();
        statTotalDegrees.textContent = data.length;

        const uniqueStreams = new Set(data.map(d => d.stream));
        statActiveStreams.textContent = uniqueStreams.size;

        renderDegreesTable();
    }

    // Render the Management Table
    function renderDegreesTable() {
        const data = getMasterData();
        degreesTableBody.innerHTML = ''; // Clear current

        if (data.length === 0) {
            degreesTableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--c-greige); padding: 2rem;">No degree programs found.</td></tr>';
            return;
        }

        data.forEach((deg, index) => {
            const tr = document.createElement('tr');

            // Limit universities display length
            const uniList = deg.universities.join(', ');
            const uniDisplay = uniList.length > 50 ? uniList.substring(0, 50) + '...' : uniList;

            // Derive stream colors and initials for the icon
            let iconBg, iconColor, initials;
            switch (deg.stream) {
                case 'Arts': iconBg = '#FCE7F3'; iconColor = '#BE185D'; initials = 'Ar'; break;
                case 'Commerce': iconBg = '#FEF3C7'; iconColor = '#B45309'; initials = 'Co'; break;
                case 'Physical Science': iconBg = '#DBEAFE'; iconColor = '#1D4ED8'; initials = 'PS'; break;
                case 'Biological Science': iconBg = '#DCFCE7'; iconColor = '#15803D'; initials = 'BS'; break;
                case 'Technology': iconBg = '#F3E8FF'; iconColor = '#7E22CE'; initials = 'Te'; break;
                default: iconBg = '#F3F4F6'; iconColor = '#4B5563'; initials = 'Un';
            }

            // Simulate Assessment Structure (Progress bars matching the reference Heating/Cooling)
            // If they entered real data we'd use it, otherwise fake the visuals to match the reference
            const written = Math.floor(Math.random() * 6) + 3; // 3 to 8
            const practical = Math.floor(Math.random() * 4) + 1; // 1 to 4

            const hasDeepData = !!deg.programDetails;
            const deepDataBadge = hasDeepData ? `<span class="topbar-badge" style="background:#ECFDF5; color:#059669; border:1px solid #A7F3D0; margin-left:8px;">Deep Data</span>` : '';

            tr.innerHTML = `
                <td>
                    <input type="checkbox" class="table-checkbox">
                </td>
                <td>
                    <div class="table-icon-group">
                        <div class="t-icon" style="background:${iconBg}; color:${iconColor};">${initials}</div>
                        <div>
                            <div class="t-title">${deg.name} ${deepDataBadge}</div>
                            <div class="t-sub">${deg.stream} Stream • Min Z: ${deg.minZScore}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <div style="display:flex; gap: 0.5rem; flex-wrap:wrap; max-width: 250px;">
                        ${deg.vacancies.slice(0, 3).map(v => `<span style="font-size:0.75rem; color:var(--adm-text-grey); background:var(--adm-bg); padding:2px 6px; border-radius:4px;">${v}</span>`).join('')}
                        ${deg.vacancies.length > 3 ? `<span style="font-size:0.75rem; color:var(--adm-text-grey);">+${deg.vacancies.length - 3} more</span>` : ''}
                    </div>
                </td>
                <td>
                    <div style="display:flex; gap: 2rem;">
                        <div>
                            <div style="font-size:0.7rem; color:var(--adm-text-grey); text-transform:uppercase; margin-bottom:4px;">Written Exams</div>
                            <div class="t-bar-container">
                                <span class="t-bar-val">${written}</span>
                                <div class="t-bar-track">
                                    <div class="t-bar-fill" style="width: ${written * 10}%;"></div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div style="font-size:0.7rem; color:var(--adm-text-grey); text-transform:uppercase; margin-bottom:4px;">Practicals</div>
                            <div class="t-bar-container">
                                <span class="t-bar-val">${practical}</span>
                                <div class="t-bar-track">
                                    <div class="t-bar-fill" style="width: ${practical * 15}%; background:#FBBF24;"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </td>
                <td style="text-align: right;">
                    <button class="btn-chevron btn-danger" data-id="${deg.id}">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                </td>
            `;

            degreesTableBody.appendChild(tr);
        });

        // Attach event listeners to new dynamic Delete buttons
        document.querySelectorAll('.btn-danger').forEach(btn => {
            btn.addEventListener('click', handleDeleteDegree);
        });
    }

    // Handle Deleting a Program
    function handleDeleteDegree(e) {
        const idToDelete = e.target.getAttribute('data-id');
        if (confirm('Are you sure you want to completely remove this program from the database? This affects the live search results.')) {
            let data = getMasterData();
            data = data.filter(deg => deg.id !== idToDelete);
            saveMasterData(data);

            // Re-render
            loadDashboardData();
        }
    }

    // ----- DYNAMIC FORM ACTIONS -----

    addModuleBtn.addEventListener('click', () => {
        const row = document.createElement('div');
        row.className = 'dynamic-row module-row';
        row.innerHTML = `
            <input type="text" class="clean-input mod-year" placeholder="Year (e.g. Year 2)" style="flex: 1;">
            <input type="text" class="clean-input mod-topics" placeholder="Topics (Comma Separated)" style="flex: 2;">
            <button type="button" class="btn-remove-row" onclick="this.parentElement.remove()">✕</button>
        `;
        modulesContainer.appendChild(row);
    });

    addAssessmentBtn.addEventListener('click', () => {
        const row = document.createElement('div');
        row.className = 'dynamic-row assessment-row';
        row.innerHTML = `
            <input type="text" class="clean-input ass-type" placeholder="Type (e.g. Final Project)" style="flex: 2;">
            <input type="text" class="clean-input ass-perc" placeholder="Weight (e.g. 40%)" style="flex: 1;">
            <button type="button" class="btn-remove-row" onclick="this.parentElement.remove()">✕</button>
        `;
        assessmentsContainer.appendChild(row);
    });

    // Handle Adding a New Program
    addDegreeForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Parse form inputs
        const title = document.getElementById('new-deg-title').value;
        const stream = document.getElementById('new-deg-stream').value;
        const zscoreStr = document.getElementById('new-deg-zscore').value;

        // Split comma separated arrays, trim whitespace
        const unisRaw = document.getElementById('new-deg-unis').value;
        const universities = unisRaw.split(',').map(u => u.trim()).filter(u => u.length > 0);

        const jobsRaw = document.getElementById('new-deg-jobs').value;
        const vacancies = jobsRaw.split(',').map(j => j.trim()).filter(j => j.length > 0);

        const generatedId = title.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Math.floor(Math.random() * 1000);

        // --- Advanced Details Parsing ---
        const primaryUni = document.getElementById('adv-primary-uni').value.trim();
        let programDetails = null;

        if (primaryUni) {
            // Parse Modules
            const modules = [];
            document.querySelectorAll('.module-row').forEach(row => {
                const year = row.querySelector('.mod-year').value.trim();
                const topicsRaw = row.querySelector('.mod-topics').value;
                const topics = topicsRaw.split(',').map(t => t.trim()).filter(t => t.length > 0);
                if (year || topics.length > 0) {
                    modules.push({ year, topics });
                }
            });

            // Parse Assessments
            const assessments = [];
            document.querySelectorAll('.assessment-row').forEach(row => {
                const type = row.querySelector('.ass-type').value.trim();
                const percentage = row.querySelector('.ass-perc').value.trim();
                if (type || percentage) {
                    assessments.push({ type, percentage });
                }
            });

            // Parse Career Stats
            const employmentRate = document.getElementById('adv-emp-rate').value.trim();
            const avgSalary = document.getElementById('adv-avg-sal').value.trim();
            const employersRaw = document.getElementById('adv-employers').value;
            const topEmployers = employersRaw.split(',').map(e => e.trim()).filter(e => e.length > 0);
            const demand = document.getElementById('adv-demand').value.trim();

            programDetails = {
                [primaryUni]: {
                    modules: modules,
                    assessments: assessments,
                    careerStats: {
                        employmentRate: employmentRate,
                        averageStartingSalary: avgSalary,
                        topEmployers: topEmployers
                    },
                    careerPaths: vacancies, // inherit from base config
                    industryDemand: demand,
                    testimonials: [] // Default empty
                }
            };
        }

        const newDegreeObj = {
            id: generatedId,
            name: title,
            stream: stream,
            minZScore: parseFloat(zscoreStr) || 0,
            universities: universities,
            vacancies: vacancies,
            isTopMatch: false // Default new additions to false
        };

        if (programDetails) {
            newDegreeObj.programDetails = programDetails;
        }

        // Save
        const data = getMasterData();
        data.unshift(newDegreeObj); // Add to beginning of array
        saveMasterData(data);

        // UI Reset
        addDegreeForm.reset();
        alert(`Successfully added "${title}" to the database!`);

        // Refresh Table view
        loadDashboardData();

        // Navigate back to the table view automatically
        document.querySelector('[data-view="manage-degrees"]').click();
    });

});
