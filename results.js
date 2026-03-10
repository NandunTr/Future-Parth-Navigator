document.addEventListener('DOMContentLoaded', () => {
    const resultsGrid = document.getElementById('results-grid');
    const resultsCount = document.getElementById('results-count');
    const searchSummary = document.getElementById('search-summary');

    // Retrieve search parameters from localStorage
    const searchDataRaw = localStorage.getItem('futureParthSearch');

    if (!searchDataRaw) {
        // If no data is found, redirect to the homepage
        window.location.href = 'index.html';
        return;
    }

    const searchData = JSON.parse(searchDataRaw);

    // Display summary of input
    searchSummary.innerHTML = `Based on your A-Level <strong>${searchData.stream}</strong> results<br> Z-Score: <span class="highlight">${searchData.zscore}</span> | District: ${searchData.district} | Medium: ${searchData.medium}`;

    // Filter UGC Data
    let matchedDegrees = [];

    // Simple constraint: student needs at least 'S' in all subjects to generally qualify for university
    const hasFailedSubject = searchData.subjects.some(sub => sub.grade === 'F' || sub.grade === '');

    // Helper simulating District-based Z-score variations
    // (Colombo is highly competitive, others slightly less)
    let districtAdjustment = 0;
    if (searchData.district === 'Colombo') districtAdjustment = 0.2;
    else if (searchData.district === 'Gampaha' || searchData.district === 'Kandy') districtAdjustment = 0.1;
    else if (searchData.district === 'Nuwara Eliya' || searchData.district === 'Moneragala') districtAdjustment = -0.15;

    // Z-Score Check incorporating the selected district
    const baseZscore = minimumZScores[searchData.stream] || 1.0;
    const requiredZscore = baseZscore + districtAdjustment;
    const meetsZscore = searchData.zscore >= requiredZscore;

    if (!hasFailedSubject && meetsZscore) {
        matchedDegrees = ugcData.filter(program => {
            // Check if this degree program accepts the user's selected stream
            return program.streams.includes(searchData.stream);
        }).map(program => {
            // Recommendation Algorithm: If they exceed the cutoff by a huge margin (0.3+), mark as Top Match
            let margin = searchData.zscore - requiredZscore;
            if (margin >= 0.3) {
                return { ...program, isTopMatch: true };
            }
            return program;
        });
    }

    renderResults(matchedDegrees);
    function renderResults(degrees) {
        resultsGrid.innerHTML = '';

        if (degrees.length === 0) {
            resultsCount.textContent = hasFailedSubject
                ? "You need at least an 'S' pass in all 3 subjects to qualify for state university programs."
                : (!meetsZscore
                    ? `Your Z-Score (${searchData.zscore}) may be lower than the estimated cut-off for the ${searchData.stream} stream.`
                    : "We couldn't find matching state university programs for your exact criteria.");
            resultsCount.style.color = 'var(--accent-1)';
            return;
        }

        resultsCount.textContent = `Found ${degrees.length} degree programs in State Universities`;
        resultsCount.style.color = 'var(--text-secondary)';

        degrees.forEach((deg, index) => {
            const delay = index * 0.1;

            const card = document.createElement('div');
            card.className = 'course-card';
            card.style.animationDelay = `${delay}s`;
            card.style.position = 'relative';

            const jobsHtml = deg.vacancies.map(job => `<span class="job-tag">${job}</span>`).join('');

            let universitiesHtml = deg.universities.map(uni => {
                // Ensure every university gets a 'View Details' button by injecting fallback data if missing
                let detailObj;
                if (deg.programDetails && deg.programDetails[uni]) {
                    detailObj = deg.programDetails[uni];
                } else if (deg.programDetails && Object.keys(deg.programDetails).length > 0) {
                    detailObj = Object.values(deg.programDetails)[0];
                } else {
                    detailObj = {
                        modules: [
                            { year: "Year 1 (Foundations)", topics: ["Introduction to Area", "Core Theoretical Concepts", "Basic Application"] },
                            { year: "Year 2 (Intermediate)", topics: ["Advanced Topics", "Practical Training", "Elective Modules"] },
                            { year: "Years 3 & 4 (Advanced)", topics: ["Research Project", "Industry Placement", "Specialization"] }
                        ],
                        assessments: [
                            { type: "Written Examinations", percentage: "60%" },
                            { type: "Continuous Assessments", percentage: "20%" },
                            { type: "Project Work / Practicals", percentage: "20%" }
                        ],
                        careerStats: {
                            employmentRate: "85%+ within 6 months",
                            averageStartingSalary: "Standard Industry Rates",
                            topEmployers: ["Top Tier Local Companies", "Multinational Corporations", "Government Sector"]
                        },
                        careerPaths: deg.vacancies && deg.vacancies.length > 0 ? deg.vacancies : ["Industry Roles", "Higher Education"],
                        industryDemand: "Consistent demand across both private and public sectors for skilled graduates.",
                        testimonials: []
                    };
                }

                const detailDataString = encodeURIComponent(JSON.stringify(detailObj));

                // Creative Alignment: Flexbox rows linking the university directly to the button
                return `<li style="display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0.8rem; background: var(--c-white); border: 1px solid rgba(0,0,0,0.06); border-radius: 10px; margin-bottom: 0.8rem; transition: transform 0.2s, box-shadow 0.2s; cursor: default;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.05)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                            <div style="display: flex; align-items: center; gap: 0.6rem;">
                                <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--c-blue); box-shadow: 0 0 0 3px rgba(62,150,244,0.15);"></div>
                                <span style="font-weight: 600; font-size: 0.95rem; color: var(--c-dark); letter-spacing: -0.2px;">${uni}</span>
                            </div>
                            <button class="curriculum-btn" style="padding: 0.4rem 1rem; font-size: 0.8rem; flex-shrink: 0; background: var(--c-blue); color: white; border: none; border-radius: 20px; font-weight: 500; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='#307cd6';" onmouseout="this.style.background='var(--c-blue)';" onclick="openProgramModal(this, '${deg.name}', '${uni}', '${detailDataString}')">View Details</button>
                        </li>`;
            }).join('');

            const hue = (index * 45) % 360;
            const bgGradient = `linear-gradient(135deg, hsla(${hue}, 80%, 90%, 0.5), hsla(${(hue + 60) % 360}, 80%, 95%, 0.5))`;

            let topMatchBadge = '';
            let cardGlow = '';
            if (deg.isTopMatch) {
                topMatchBadge = `<div style="position:absolute; top:-12px; right:20px; background:linear-gradient(135deg, #FFD700, #F59E0B); color:#fff; padding:6px 16px; border-radius:30px; font-weight:700; font-size:0.85rem; box-shadow:0 10px 20px rgba(245,158,11,0.3); z-index:5; letter-spacing:0.5px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" style="margin-right:6px; vertical-align:middle; position:relative; top:-2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>Top Recommendation</div>`;
                cardGlow = 'box-shadow: 0 0 0 2px rgba(62,150,244,0.4), 0 20px 40px rgba(62,150,244,0.15);';
            }

            card.innerHTML = `
                ${topMatchBadge}
                <div class="card-header" style="background: ${bgGradient}; height: 90px; position: relative; border-radius: 20px 20px 0 0; ${deg.isTopMatch ? cardGlow : ''}">
                    <span class="uni-badge" style="position: absolute; bottom: -15px; left: 2.5rem; background: var(--c-dark); color: white; padding: 6px 16px; border-radius: 30px; font-size: 0.8rem; font-weight: 600; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">UGC Approved</span>
                </div>
                <div class="card-body" style="padding: 3rem 2.5rem 2rem 2.5rem; display: flex; flex-direction: column; flex-grow: 1;">
                    <h3 class="course-title">${deg.name}</h3>
                    
                    <div class="course-details" style="display: block; background: transparent; padding: 0;">
                        <div class="detail-item" style="margin-bottom: 2rem;">
                            <span class="detail-label" style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.8rem; color: var(--c-greige); text-transform: uppercase; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.5px;">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                State Universities Offering This Program
                            </span>
                            <ul class="uni-list" style="list-style: none; padding-left: 0; margin-top: 1rem;">
                                ${universitiesHtml}
                            </ul>
                        </div>
                    </div>

                    <div class="jobs-section" style="margin-top: auto;">
                        <div class="jobs-title" style="display: flex; align-items: center; gap: 0.5rem; color: var(--c-dark); font-size:0.95rem;">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--c-blue)" stroke-width="2">
                                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                                <line x1="12" y1="22.08" x2="12" y2="12"></line>
                            </svg>
                            Potential Job Opportunities
                        </div>
                        <div class="jobs-list" style="margin-top: 1rem;">
                            ${jobsHtml}
                        </div>
                    </div>
                </div>
                <div style="background: #fcfcfc; border-top: 1px solid rgba(0,0,0,0.04); padding: 1.5rem 2.5rem; border-radius: 0 0 20px 20px;">
                    <label class="compare-checkbox-label" style="width: 100%; justify-content: center; margin-top: 0; font-weight: 500; color: var(--c-blue); cursor: pointer;">
                        <input type="checkbox" class="compare-cb" value="${deg.id}" onchange="toggleCompare(this, '${deg.id}')" style="accent-color: var(--c-blue); transform: scale(1.2); margin-right: 8px;"> 
                        Add to Compare
                    </label>
                </div>
            `;

            resultsGrid.appendChild(card);
        });
    }
});

// Multi-Tab Modal Logic
function openProgramModal(btnEl, degreeName, uniName, encodedData) {
    const data = JSON.parse(decodeURIComponent(encodedData));

    let modalOverlay = document.getElementById('program-modal');
    if (!modalOverlay) {
        modalOverlay = document.createElement('div');
        modalOverlay.id = 'program-modal';
        modalOverlay.className = 'modal-overlay';

        modalOverlay.innerHTML = `
            <div class="modal-content expanded-modal">
                <div class="modal-header">
                    <div>
                        <h3 id="modal-degree-title">Degree Name</h3>
                        <p id="modal-uni-title" style="margin: 5px 0 0 0; color: #555; font-size: 0.95rem; font-weight: 500;">University</p>
                    </div>
                    <button class="close-btn" onclick="closeProgramModal()">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>
                
                <div class="modal-tabs">
                    <button class="tab-btn active" onclick="switchTab('tab-curriculum')">Curriculum</button>
                    <button class="tab-btn" onclick="switchTab('tab-assessments')">Assessments</button>
                    <button class="tab-btn" onclick="switchTab('tab-careers')">Careers & Demand</button>
                    <button class="tab-btn" onclick="switchTab('tab-testimonials')">Testimonials</button>
                </div>

                <div class="modal-body-container">
                    <div id="tab-curriculum" class="tab-content active"></div>
                    <div id="tab-assessments" class="tab-content"></div>
                    <div id="tab-careers" class="tab-content"></div>
                    <div id="tab-testimonials" class="tab-content"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modalOverlay);

        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeProgramModal();
        });
    }

    document.getElementById('modal-degree-title').innerText = degreeName;
    document.getElementById('modal-uni-title').innerText = uniName;

    // Build Tab 1: Curriculum
    let currHtml = '';
    if (data.modules) {
        data.modules.forEach(yearBlock => {
            let topicList = yearBlock.topics.map(topic => `<li>${topic}</li>`).join('');
            currHtml += `
                <div class="module-year">
                    <h4>${yearBlock.year}</h4>
                    <ul class="module-list">${topicList}</ul>
                </div>
            `;
        });
    }
    document.getElementById('tab-curriculum').innerHTML = currHtml || '<p>No specific module data available.</p>';

    // Build Tab 2: Assessments
    let assessHtml = '<div class="assessment-grid">';
    if (data.assessments) {
        data.assessments.forEach(a => {
            assessHtml += `
                <div class="assessment-card">
                    <div class="assess-pct">${a.percentage}</div>
                    <div class="assess-type">${a.type}</div>
                </div>
            `;
        });
        assessHtml += '</div>';
    } else {
        assessHtml = '<p>No specific assessment data available.</p>';
    }
    document.getElementById('tab-assessments').innerHTML = assessHtml;

    // Build Tab 3: Careers
    let careersHtml = '';
    if (data.careerStats) {
        careersHtml += `
            <div class="stats-row">
                <div class="stat-box"><div class="stat-val highlight">${data.careerStats.employmentRate}</div><div class="stat-lbl">Employment Rate</div></div>
                <div class="stat-box"><div class="stat-val">${data.careerStats.averageStartingSalary}</div><div class="stat-lbl">Avg Starting Salary</div></div>
            </div>
            
            <h4 style="margin-top: 2rem; color: var(--c-dark);">Top Employers</h4>
            <div class="tags-container">${data.careerStats.topEmployers.map(t => `<span class="job-tag employer-tag">${t}</span>`).join('')}</div>
            
            <h4 style="margin-top: 1.5rem; color: var(--c-dark);">Target Career Paths</h4>
            <div class="tags-container">${data.careerPaths.map(t => `<span class="job-tag">${t}</span>`).join('')}</div>
            
            <div class="industry-demand-box">
                <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:8px; vertical-align:middle;"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>Industry Demand</h4>
                <p>${data.industryDemand}</p>
            </div>
        `;
    } else {
        careersHtml = '<p>No specific career data available.</p>';
    }
    document.getElementById('tab-careers').innerHTML = careersHtml;

    // Build Tab 4: Testimonials
    let testHtml = '<div class="testimonials-grid">';
    if (data.testimonials) {
        data.testimonials.forEach(t => {
            // Check if there's a videoUrl to render an iframe instead of an image
            let mediaHtml = t.videoUrl
                ? `<iframe src="${t.videoUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="test-video"></iframe>`
                : `<img src="${t.thumb}" alt="Testimonial" class="test-thumb">`;

            testHtml += `
                <div class="testimonial-card">
                    <div class="media-container">${mediaHtml}</div>
                    <div class="test-body">
                        <p class="quote">"${t.quote}"</p>
                        <div class="test-author">
                            <strong>${t.name}</strong>
                            <span>${t.role}</span>
                        </div>
                    </div>
                </div>
            `;
        });
        testHtml += '</div>';
    } else {
        testHtml = '<p>No testimonials available.</p>';
    }
    document.getElementById('tab-testimonials').innerHTML = testHtml;

    // Reset to first tab
    switchTab('tab-curriculum');

    // Show Modal
    modalOverlay.classList.add('active');
}

function closeProgramModal() {
    const modalOverlay = document.getElementById('program-modal');
    if (modalOverlay) modalOverlay.classList.remove('active');
}

window.switchTab = function (tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    const btns = document.querySelectorAll('.tab-btn');

    tabs.forEach(t => t.classList.remove('active'));
    btns.forEach(b => b.classList.remove('active'));

    document.getElementById(tabId).classList.add('active');

    // Find matching button and activate
    const activeBtn = Array.from(btns).find(b => b.getAttribute('onclick').includes(tabId));
    if (activeBtn) activeBtn.classList.add('active');
}

// === COMPARISON TOOL LOGIC ===
let compareList = [];

window.toggleCompare = function (cbEl, degId) {
    if (cbEl.checked) {
        if (compareList.length >= 3) {
            alert("You can only compare up to 3 programs at a time. Please uncheck one first.");
            cbEl.checked = false;
            return;
        }
        compareList.push(degId);
    } else {
        compareList = compareList.filter(id => id !== degId);
    }

    updateCompareBar();
}

function updateCompareBar() {
    const bar = document.getElementById('compare-bar');
    const countEl = document.getElementById('compare-count');

    if (countEl) countEl.innerText = compareList.length;

    if (bar) {
        if (compareList.length > 0) {
            bar.style.display = 'flex';
        } else {
            bar.style.display = 'none';
            window.closeCompareModal();
        }
    }
}

window.clearCompare = function () {
    compareList = [];
    document.querySelectorAll('.compare-cb').forEach(cb => cb.checked = false);
    updateCompareBar();
}

window.openCompareModal = function () {
    if (compareList.length === 0) return;

    const modal = document.getElementById('compare-modal');
    const tbody = document.getElementById('compare-modal-body');

    // Find the full degree objects from ugcData
    const selectedPrograms = compareList.map(id => ugcData.find(d => d.id === id)).filter(Boolean);

    let html = '<div class="compare-table-wrapper"><table class="compare-table">';
    html += '<thead><tr>';
    selectedPrograms.forEach(p => {
        html += `<th>${p.name}</th>`;
    });
    html += '</tr></thead><tbody>';

    // Universities Row
    html += '<tr>';
    selectedPrograms.forEach(p => {
        html += `<td><strong style="color:var(--c-dark)">Available at:</strong><ul style="margin-top:0.5rem">${p.universities.map(u => `<li>${u}</li>`).join('')}</ul></td>`;
    });
    html += '</tr>';

    // Careers Row
    html += '<tr>';
    selectedPrograms.forEach(p => {
        html += `<td><strong style="color:var(--c-dark)">Target Careers:</strong><br><div style="margin-top:8px">${p.vacancies.map(v => `<span class="job-tag">${v}</span>`).join('')}</div></td>`;
    });
    html += '</tr>';

    // Detailed Stats (If available via programDetails)
    html += '<tr>';
    selectedPrograms.forEach(p => {
        let detKey = Object.keys(p.programDetails || {})[0];
        let details = detKey ? p.programDetails[detKey] : null;

        if (details && details.careerStats) {
            html += `<td>
                <strong style="color:var(--c-blue); font-size:1.1rem; display:block; margin-bottom:1rem;">Employment Data</strong>
                <strong style="color:var(--c-dark)">Employment Rate:</strong> <span class="highlight" style="font-weight:700; color:var(--c-blue)">${details.careerStats.employmentRate}</span><br><br>
                <strong style="color:var(--c-dark)">Avg. Salary:</strong> ${details.careerStats.averageStartingSalary}
            </td>`;
        } else {
            html += `<td style="color:var(--c-greige); font-style:italic;">General UGC Program<br>Specific detailed stats not loaded.</td>`;
        }
    });
    html += '</tr>';

    html += '</tbody></table></div>';

    tbody.innerHTML = html;
    modal.classList.add('active');
}

window.closeCompareModal = function () {
    const modal = document.getElementById('compare-modal');
    if (modal) modal.classList.remove('active');
}
