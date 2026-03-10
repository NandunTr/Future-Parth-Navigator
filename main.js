document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('finder-form');
    const resultsSection = document.getElementById('results-section');
    const resultsGrid = document.getElementById('results-grid');
    const resultsCount = document.getElementById('results-count');
    const streamSelect = document.getElementById('stream');
    const subjectsContainer = document.getElementById('subjects-container');
    const subject1 = document.getElementById('subject1');
    const subject2 = document.getElementById('subject2');
    const subject3 = document.getElementById('subject3');

    const streamSubjects = {
        'Physical Science': ['Combined Mathematics', 'Physics', 'Chemistry', 'Information & Communication Technology (ICT)'],
        'Biological Science': ['Biology', 'Chemistry', 'Physics', 'Agriculture'],
        'Commerce': ['Accounting', 'Business Studies', 'Economics', 'Business Statistics', 'Information & Communication Technology (ICT)'],
        'Arts': ['Sinhala', 'Tamil', 'English', 'Geography', 'History', 'Logic', 'Political Science', 'Dancing', 'Music', 'Art'],
        'Technology': ['Engineering Technology', 'Biosystems Technology', 'Science for Technology', 'Information & Communication Technology (ICT)']
    };

    streamSelect.addEventListener('change', (e) => {
        const stream = e.target.value;
        if (stream) {
            subjectsContainer.style.display = 'block';
            const optionsHtml = '<option value="">Select Subject</option>' +
                streamSubjects[stream].map(sub => `<option value="${sub}">${sub}</option>`).join('');
            subject1.innerHTML = optionsHtml;
            subject2.innerHTML = optionsHtml;
            subject3.innerHTML = optionsHtml;
        } else {
            subjectsContainer.style.display = 'none';
        }
    });

    // Simple grade to apprx point conversion
    const gradePoints = {
        'A': 5,
        'B': 4,
        'C': 3,
        'S': 1,
        'F': 0,
        '': 0
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Gather all inputs
        const stream = document.getElementById('stream').value;
        const g1 = document.getElementById('grade1').value;
        const g2 = document.getElementById('grade2').value;
        const g3 = document.getElementById('grade3').value;
        const sub1 = document.getElementById('subject1').value;
        const sub2 = document.getElementById('subject2').value;
        const sub3 = document.getElementById('subject3').value;
        const zscore = document.getElementById('zscore').value;
        const district = document.getElementById('district').value;
        const medium = document.getElementById('medium').value;

        // Store data to pass to the next page
        const searchParams = {
            stream,
            subjects: [
                { name: sub1, grade: g1 },
                { name: sub2, grade: g2 },
                { name: sub3, grade: g3 }
            ],
            zscore: parseFloat(zscore),
            district,
            medium
        };

        localStorage.setItem('futureParthSearch', JSON.stringify(searchParams));

        // Redirect to results page
        window.location.href = 'results.html';
    });
});

// === MULTI-LANGUAGE SUPPORT ===
const translations = {
    en: {
        nav_home: "Home", nav_about: "About", nav_courses: "Courses",
        trust_easy: "User Friendly", trust_easy_desc: "Optimized for all smartphones",
        trust_free: "100% Free", trust_free_desc: "Accessible for all students",
        trust_updated: "Annually Updated", trust_updated_desc: "Latest 2024/2025 Data",
        trust_verified: "UGC Verified", trust_verified_desc: "Official university information"
    },
    si: {
        nav_home: "මුල් පිටුව", nav_about: "අප ගැන", nav_courses: "පාඨමාලා",
        trust_easy: "භාවිතයට පහසුයි", trust_easy_desc: "සියලුම ස්මාර්ට්ෆෝන් සඳහා ප්‍රශස්තයි",
        trust_free: "100% නොමිලේ", trust_free_desc: "සියලුම සිසුන්ට ප්‍රවේශ විය හැක",
        trust_updated: "වාර්ෂිකව යාවත්කාලීන වේ", trust_updated_desc: "නවතම 2024/2025 දත්ත",
        trust_verified: "UGC තහවුරු කර ඇත", trust_verified_desc: "නිල විශ්වවිද්‍යාල තොරතුරු"
    },
    ta: {
        nav_home: "முகப்பு", nav_about: "எங்களை பற்றி", nav_courses: "பாடநெறிகள்",
        trust_easy: "பயனர்ப்படுத்த எளிதானது", trust_easy_desc: "அனைத்து ஸ்மார்ட்போன்களுக்கும் மேம்படுத்தப்பட்டுள்ளது",
        trust_free: "100% இலவசம்", trust_free_desc: "அனைத்து மாணவர்களுக்கும் அணுகக்கூடியது",
        trust_updated: "ஆண்டுதோறும் புதுப்பிக்கப்படும்", trust_updated_desc: "சமீபத்திய 2024/2025 தரவு",
        trust_verified: "UGC சரிபார்க்கப்பட்டது", trust_verified_desc: "அதிகாரப்பூர்வ பல்கலைக்கழக தகவல்"
    }
};

window.changeLanguage = function (lang) {
    localStorage.setItem('userLang', lang);
    const elements = document.querySelectorAll('[data-i18n]');

    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
};

// Auto-load saved language or default to EN
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('userLang') || 'en';
    const langSelector = document.getElementById('lang-selector');
    if (langSelector) {
        langSelector.value = savedLang;
        changeLanguage(savedLang);
    }
});
