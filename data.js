// Comprehensive UGC Mock Data based on the 2024/2025 Handbook
const ugcData = [
    // 1. Arts Stream
    {
        id: "arts-1",
        name: "Arts (General/Special)",
        streams: ["Arts"],
        universities: ["University of Colombo", "University of Peradeniya", "University of Sri Jayewardenepura", "University of Kelaniya", "University of Jaffna", "University of Ruhuna", "Eastern University", "South Eastern University", "Rajarata University"],
        vacancies: ["Teacher", "Administrator", "Civil Servant", "Researcher", "Writer", "Social Worker"]
    },
    {
        id: "arts-2",
        name: "Mass Media & Performing Arts",
        streams: ["Arts"],
        universities: ["Sripalee Campus (University of Colombo)"],
        vacancies: ["Journalist", "Media Producer", "PR Specialist", "Broadcaster"]
    },
    {
        id: "arts-3",
        name: "Communication Studies",
        streams: ["Arts"],
        universities: ["Trincomalee Campus (Eastern University)"],
        vacancies: ["Corporate Communications", "Journalist", "Copywriter"]
    },
    {
        id: "arts-4",
        name: "Teaching English as a Second Language (TESL)",
        streams: ["Arts"],
        universities: ["University of Kelaniya", "University of Sri Jayewardenepura", "Sabaragamuwa University"],
        vacancies: ["English Teacher", "Language Consultant", "Curriculum Developer"]
    },
    {
        id: "arts-5",
        name: "Peace and Conflict Resolution",
        streams: ["Arts"],
        universities: ["University of Kelaniya"],
        vacancies: ["NGO Worker", "Diplomat", "Policy Analyst"]
    },
    {
        id: "arts-6",
        name: "Social Work",
        streams: ["Arts"],
        universities: ["University of Peradeniya", "University of Sri Jayewardenepura"],
        vacancies: ["Social Worker", "Counselor", "Community Development Officer"]
    },
    {
        id: "arts-7",
        name: "Information Technology (Arts)",
        streams: ["Arts"],
        universities: ["University of Sri Jayewardenepura"],
        vacancies: ["IT Coordinator", "Systems Analyst", "Technical Writer"]
    },
    {
        id: "arts-8",
        name: "Aesthetic Studies (Music, Dance, Drama, Visual Arts)",
        streams: ["Arts"],
        universities: ["University of the Visual & Performing Arts", "University of Jaffna", "Swamy Vipulananda Institute (Eastern University)"],
        vacancies: ["Artist", "Performer", "Art Teacher", "Choreographer", "Designer"]
    },

    // 2. Commerce Stream
    {
        id: "com-1",
        name: "Management & Business Administration",
        streams: ["Commerce"],
        universities: ["University of Colombo", "University of Peradeniya", "University of Sri Jayewardenepura", "University of Kelaniya", "University of Jaffna", "University of Ruhuna", "Eastern University", "South Eastern University", "Rajarata University", "Sabaragamuwa University", "Wayamba University"],
        vacancies: ["Business Manager", "HR Manager", "Marketing Executive", "Entrepreneur"],
        programDetails: {
            "University of Sri Jayewardenepura": {
                modules: [
                    { year: "Year 1 (Business Foundations)", topics: ["Principles of Management", "Economics for Managers", "Quantitative Techniques", "Business Communication", "Information Technology", "Business Law", "Accounting for Managers"] },
                    { year: "Year 2 (Functional Management)", topics: ["Organisational Behaviour", "HR Management", "Marketing Management", "Operations Management", "Financial Management", "Business Information Systems", "Entrepreneurship"] },
                    { year: "Years 3 & 4 (Strategic)", topics: ["Business Ethics", "Operations Research", "Digital Business", "Strategic Management", "International Business", "Corporate Finance"] }
                ],
                assessments: [
                    { type: "End of Semester Written Exams", percentage: "60%" },
                    { type: "Continuous Assignments & Reports", percentage: "25%" },
                    { type: "Group Presentations", percentage: "15%" }
                ],
                careerStats: {
                    employmentRate: "92% within 6 months",
                    averageStartingSalary: "Rs. 80,000 - Rs. 150,000",
                    topEmployers: ["John Keells Holdings", "Brandix", "MAS Holdings", "Dialog Axiata", "Commercial Bank"]
                },
                careerPaths: ["Management Trainee", "HR Business Partner", "Marketing Manager", "Financial Analyst", "Operations Lead"],
                industryDemand: "High demand for versatile business graduates capable of digital transformation leadership and cross-functional management.",
                testimonials: [
                    { name: "Prof. Anura Kumara", role: "Dean, Faculty of Management", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumb: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&w=300&q=80", quote: "Our graduates lead the corporate sector in Sri Lanka." },
                    { name: "Kavindu Perera", role: "Alumnus, Brand Manager at MAS", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", thumb: "https://images.unsplash.com/photo-1542596594-649edbc13630?auto=format&fit=crop&w=300&q=80", quote: "The strategic thinking taught perfectly prepared me for executive roles." }
                ]
            }
        }
    },
    {
        id: "com-2",
        name: "Commerce",
        streams: ["Commerce"],
        universities: ["University of Sri Jayewardenepura", "University of Kelaniya", "University of Jaffna", "Eastern University", "South Eastern University"],
        vacancies: ["Accountant", "Financial Analyst", "Tax Consultant", "Auditor"]
    },
    {
        id: "com-3",
        name: "Management & Public Policy",
        streams: ["Commerce"],
        universities: ["University of Sri Jayewardenepura"],
        vacancies: ["Public Administrator", "Policy Advisor", "Government Official"]
    },
    {
        id: "com-4",
        name: "Real Estate Management & Valuation",
        streams: ["Commerce"],
        universities: ["University of Sri Jayewardenepura"],
        vacancies: ["Property Valuer", "Real Estate Manager", "Investment Analyst"]
    },
    {
        id: "com-5",
        name: "Business Information Systems (BIS)",
        streams: ["Commerce"],
        universities: ["University of Sri Jayewardenepura"],
        vacancies: ["Business Analyst", "IT Project Manager", "Systems Consultant"]
    },
    {
        id: "com-6",
        name: "Accounting Information Systems / Forensic Accounting",
        streams: ["Commerce"],
        universities: ["University of Kelaniya"],
        vacancies: ["Financial Systems Analyst", "Technology Risk Consultant", "Auditor", "Forensic Accountant"],
        programDetails: {
            "University of Kelaniya": {
                modules: [
                    { year: "Core Auditing", topics: ["Financial Accounting", "Management Accounting", "Introduction to Finance", "Business Environment", "Financial Crime Investigation", "Financial Reporting"] },
                    { year: "Forensic Specialization", topics: ["Fraud Examination", "Forensic Accounting & Expert Witness", "Global Governance", "Auditing and Assurance", "Digital Forensics", "Money Laundering"] }
                ],
                assessments: [
                    { type: "Written Examinations", percentage: "70%" },
                    { type: "Case Study Analysis", percentage: "20%" },
                    { type: "Mock Trial/Presentations", percentage: "10%" }
                ],
                careerStats: {
                    employmentRate: "95% within 6 months",
                    averageStartingSalary: "Rs. 100,000 - Rs. 180,000",
                    topEmployers: ["KPMG", "PwC", "Ernst & Young", "Deloitte", "Central Bank of Sri Lanka"]
                },
                careerPaths: ["Forensic Accountant", "IT Auditor", "Risk & Compliance Manager", "Fraud Investigator"],
                industryDemand: "Exceptionally high demand locally and internationally due to increasing financial regulations and cybercrime.",
                testimonials: [
                    { name: "Dr. Sujewa", role: "Head of Dept", thumb: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80", quote: "We are the only local university offering this exact niche degree." },
                    { name: "Ayesha Silva", role: "Risk Consultant at KPMG", thumb: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80", quote: "The digital forensics modules gave me an immense edge." }
                ]
            }
        }
    },
    {
        id: "com-7",
        name: "Banking & Insurance",
        streams: ["Commerce"],
        universities: ["University of Vavuniya"],
        vacancies: ["Banker", "Insurance Underwriter", "Risk Manager"]
    },
    {
        id: "com-8",
        name: "Service Management",
        streams: ["Commerce"],
        universities: ["Gampaha Wickramarachchi University"],
        vacancies: ["Customer Success Manager", "Operations Manager", "Hospitality Executive"]
    },

    // 3. Biological Science Stream
    {
        id: "bio-1",
        name: "Medicine",
        streams: ["Biological Science"],
        universities: ["University of Colombo", "University of Peradeniya", "University of Sri Jayewardenepura", "University of Kelaniya", "University of Jaffna", "University of Ruhuna", "Eastern University", "Rajarata University", "Wayamba University", "Sabaragamuwa University", "University of Moratuwa", "Uva Wellassa University"],
        vacancies: ["Medical Doctor", "Surgeon", "Medical Researcher", "Public Health Officer"],
        programDetails: {
            "Rajarata University & General MBBS": {
                modules: [
                    { year: "Phase I: Pre-clinical Course (Years 1 & 2)", topics: ["Anatomy", "Biochemistry", "Physiology", "Orientation"] },
                    { year: "Phase II: Para-clinical Course (Years 3 & 4)", topics: ["Parasitology", "Microbiology", "Pharmacology", "Forensic Medicine", "Pathology", "Community Medicine", "Family Medicine"] },
                    { year: "Phase III: Clinical Course (Years 4 & 5)", topics: ["Medicine", "Surgery", "Obstetrics and Gynaecology", "Paediatrics", "Psychiatry", "Research Project"] }
                ],
                assessments: [
                    { type: "Written and MCQ Exams", percentage: "50%" },
                    { type: "OSCE (Objective Structured Clinical Exam)", percentage: "30%" },
                    { type: "Clinical Ward Classes/Vivas", percentage: "20%" }
                ],
                careerStats: {
                    employmentRate: "100% via Ministry of Health",
                    averageStartingSalary: "Rs. 150,000+ (Gov Sector Base + Allowances)",
                    topEmployers: ["Ministry of Health", "National Hospital of Sri Lanka", "Asiri Health", "Nawaloka Hospitals"]
                },
                careerPaths: ["General Practitioner", "Specialist Surgeon", "Consultant Physician", "Medical Researcher"],
                industryDemand: "Constant state-guaranteed employment. Massive global demand for skilled medical professionals.",
                testimonials: [
                    { name: "Prof. Jayantha", role: "Dean, Faculty of Medicine", thumb: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80", quote: "Our clinical rotations prepare doctors for any medical scenario." }
                ]
            }
        }
    },
    {
        id: "bio-2",
        name: "Dental Surgery",
        streams: ["Biological Science"],
        universities: ["University of Peradeniya", "University of Sri Jayewardenepura"],
        vacancies: ["Dentist", "Dental Surgeon", "Orthodontist"]
    },
    {
        id: "bio-3",
        name: "Veterinary Science",
        streams: ["Biological Science"],
        universities: ["University of Peradeniya"],
        vacancies: ["Veterinarian", "Animal Researcher", "Wildlife Officer"]
    },
    {
        id: "bio-4",
        name: "Agriculture / Export Agriculture",
        streams: ["Biological Science"],
        universities: ["University of Jaffna", "Eastern University", "Rajarata University", "Sabaragamuwa University", "Wayamba University", "Uva Wellassa University"],
        vacancies: ["Agronomist", "Agricultural Consultant", "Farm Manager", "Export Specialist"]
    },
    {
        id: "bio-5",
        name: "Agricultural Technology & Management",
        streams: ["Biological Science"],
        universities: ["University of Peradeniya"],
        vacancies: ["Agri-Tech Specialist", "Plantation Manager", "Agricultural Economist"]
    },
    {
        id: "bio-6",
        name: "Food Science & Nutrition / Technology",
        streams: ["Biological Science"],
        universities: ["University of Peradeniya", "University of Sri Jayewardenepura", "Wayamba University", "Sabaragamuwa University"],
        vacancies: ["Food Technologist", "Nutritionist", "Quality Assurance Manager", "Dietitian"]
    },
    {
        id: "bio-7",
        name: "Ayurveda Medicine",
        streams: ["Biological Science", "Arts"],
        universities: ["University of Colombo", "Gampaha Wickramarachchi University"],
        vacancies: ["Ayurvedic Doctor", "Wellness Consultant", "Researcher"]
    },
    {
        id: "bio-8",
        name: "Biological Science (Biochemistry)",
        streams: ["Biological Science"],
        universities: ["University of Colombo", "University of Peradeniya"],
        vacancies: ["Biologist", "Laboratory Technician", "Science Teacher", "Environmental Scientist"]
    },
    {
        id: "bio-9",
        name: "Allied Health Sciences",
        streams: ["Biological Science"],
        universities: ["University of Colombo", "University of Peradeniya", "University of Sri Jayewardenepura", "University of Ruhuna", "University of Jaffna", "Eastern University"],
        vacancies: ["Registered Nurse", "Pharmacist", "Medical Lab Technologist", "Physiotherapist", "Radiographer"]
    },

    // 4. Physical Science Stream
    {
        id: "phys-1",
        name: "Engineering",
        streams: ["Physical Science"],
        universities: ["University of Peradeniya", "University of Moratuwa", "University of Ruhuna", "University of Jaffna", "South Eastern University", "University of Sri Jayewardenepura"],
        vacancies: ["Civil Engineer", "Electrical Engineer", "Mechanical Engineer", "Project Manager"],
        programDetails: {
            "University of Moratuwa": {
                modules: [
                    { year: "Year 1 (Common Eng Core)", topics: ["Programming Fundamentals", "Mechanics", "Properties of Materials", "Fluid Mechanics", "Electrical Eng", "Mathematics", "Building Construction"] },
                    { year: "Year 2 & 3 (Specialization)", topics: ["Calculus", "Structural Mechanics", "Steel Structures", "Geotechnical Engineering", "Environmental Engineering", "Transportation Engineering"] },
                    { year: "Year 4 (Advanced Projects)", topics: ["Comprehensive Design Project", "Independent Research Project", "Advanced Structural Engineering", "Construction Management", "Highway Engineering"] }
                ],
                assessments: [
                    { type: "Written Examinations", percentage: "50%" },
                    { type: "Practical Lab Works", percentage: "20%" },
                    { type: "Projects & Continuous Assessments", percentage: "30%" }
                ],
                careerStats: {
                    employmentRate: "98% within 6 months",
                    averageStartingSalary: "Rs. 120,000 - Rs. 200,000",
                    topEmployers: ["MAGA Engineering", "Access Engineering", "CEB", "Dialog Axiata", "LTL Holdings"]
                },
                careerPaths: ["Structural Engineer", "Project Manager", "Consulting Engineer", "Telecommunications Engineer"],
                industryDemand: "Constant demand for infrastructure development locally and extremely high demand in the Middle East and Australia.",
                testimonials: [
                    { name: "Dr. Liyanage", role: "Senior Lecturer", thumb: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80", quote: "Moratuwa Engineering is the premier technical institution in the country." },
                    { name: "Kasun V.", role: "Civil Engineer at MAGA", thumb: "https://images.unsplash.com/photo-1542596594-649edbc13630?auto=format&fit=crop&w=300&q=80", quote: "The rigorous practical labs taught me everything I use daily on site." }
                ]
            },
            "University of Peradeniya": {
                modules: [
                    { year: "Year 1 (General Programme)", topics: ["Engineering Mechanics", "Thermodynamics", "Material Science", "Basic Electrical", "Calculus I", "Computing I"] },
                    { year: "Years 2-4 (e.g. Electrical)", topics: ["Circuit Analysis", "Signals and Systems", "Electromagnetic Theory", "Embedded Systems", "Electric Power", "Digital Signal Processing", "Undergraduate Project"] }
                ],
                assessments: [
                    { type: "Final Written Exams", percentage: "60%" },
                    { type: "Lab Practicals", percentage: "20%" },
                    { type: "Industrial Training/Reports", percentage: "20%" }
                ],
                careerStats: {
                    employmentRate: "96% within 6 months",
                    averageStartingSalary: "Rs. 100,000 - Rs. 180,000",
                    topEmployers: ["Ceylon Electricity Board", "WSO2", "Vega Innovations", "Brandix"]
                },
                careerPaths: ["Electrical Engineer", "Electronics Engineer", "Automation Engineer", "Systems Integrator"],
                industryDemand: "High demand in renewable energy, power grid management, and embedded systems.",
                testimonials: [
                    { name: "Prof. Dissanayake", role: "Dean of Engineering", thumb: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80", quote: "Our residential campus fosters holistic engineering leaders." }
                ]
            }
        }
    },
    {
        id: "phys-2",
        name: "Specialized Engineering",
        streams: ["Physical Science"],
        universities: ["University of Moratuwa"],
        vacancies: ["Mining Engineer", "Apparel Technologist", "Logistics Manager", "Supply Chain Analyst"]
    },
    {
        id: "phys-3",
        name: "Physical Science (General/Special)",
        streams: ["Physical Science"],
        universities: ["University of Colombo", "University of Peradeniya", "University of Sri Jayewardenepura", "University of Kelaniya", "University of Jaffna", "University of Ruhuna", "Eastern University", "South Eastern University"],
        vacancies: ["Physicist", "Mathematician", "Chemist", "Science Teacher", "Data Analyst"]
    },
    {
        id: "phys-4",
        name: "Computer Science",
        streams: ["Physical Science", "Commerce", "Arts"],
        universities: ["UCSC (University of Colombo)", "University of Jaffna", "University of Ruhuna", "University of Kelaniya", "University of Sri Jayewardenepura"],
        vacancies: ["Software Engineer", "Systems Architect", "Database Administrator", "QA Engineer"],
        programDetails: {
            "UCSC (University of Colombo)": {
                modules: [
                    { year: "Year 1 (Foundations)", topics: ["Information Systems", "Computer Systems", "Programming I (C)", "Database Systems", "Math for Computing", "Fund. of Software Engineering"] },
                    { year: "Year 2 (Core Computing)", topics: ["Web Application Dev", "Data Structures & Algorithms", "Data Management", "Object-Oriented Design (Java)", "Computer Networks", "Agile Software Dev"] },
                    { year: "Year 3 (Advanced)", topics: ["Professional Practice", "Information Security", "Systems Admin", "Software Dev Project I", "Mobile Dev", "QA"] }
                ],
                assessments: [
                    { type: "Written and MCQ Exams", percentage: "40%" },
                    { type: "Practical Coding Exams", percentage: "30%" },
                    { type: "Group Projects", percentage: "30%" }
                ],
                careerStats: {
                    employmentRate: "99% within 3 months",
                    averageStartingSalary: "Rs. 180,000 - Rs. 300,000+",
                    topEmployers: ["WSO2", "Sysco LABS", "IFS", "LSEG Technology", "DirectFN", "Surge Global"]
                },
                careerPaths: ["Full-Stack Engineer", "Software Architect", "Cloud Engineer", "Data Engineer", "Tech Lead"],
                industryDemand: "Massive global and local demand. CS graduates from UCSC are among the highest-paid fresh graduates in Sri Lanka.",
                testimonials: [
                    { name: "Dr. Kasun", role: "Senior Lecturer", thumb: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80", quote: "Our students regularly win global hackathons and join Fortune 500 tiers." },
                    { name: "Pivithuru Jayakody", role: "Software Engineer at WSO2", thumb: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80", quote: "The foundation in algorithms at UCSC made clearing tech interviews easy." }
                ]
            }
        }
    },
    {
        id: "phys-5",
        name: "Statistics & Operations Research",
        streams: ["Physical Science", "Commerce"],
        universities: ["University of Colombo", "University of Peradeniya", "Sabaragamuwa University"],
        vacancies: ["Data Scientist", "Statistician", "Operations Researcher", "Actuary"]
    },
    {
        id: "phys-6",
        name: "Artificial Intelligence",
        streams: ["Physical Science"],
        universities: ["University of Moratuwa"],
        vacancies: ["AI Engineer", "Machine Learning Researcher", "Robotics Specialist"]
    },

    // 5. Engineering Technology & Biosystems Technology Streams
    {
        id: "tech-1",
        name: "Engineering Technology (BET)",
        streams: ["Technology"],
        universities: ["University of Sri Jayewardenepura", "University of Kelaniya", "University of Jaffna", "University of Ruhuna", "Rajarata University", "Uva Wellassa University", "Wayamba University", "University of Colombo", "Sabaragamuwa University"],
        vacancies: ["Engineering Technologist", "Manufacturing Engineer", "Process Engineer", "Mechatronics Specialist"]
    },
    {
        id: "tech-2",
        name: "Biosystems Technology (BBST)",
        streams: ["Technology"],
        universities: ["University of Sri Jayewardenepura", "University of Jaffna", "Eastern University", "Rajarata University", "South Eastern University", "Uva Wellassa University", "Wayamba University", "University of Colombo", "Sabaragamuwa University", "University of Ruhuna", "University of Kelaniya"],
        vacancies: ["Agricultural Technologist", "Food Production Manager", "Bioenergy Specialist", "Environmental Technologist"]
    },
    {
        id: "tech-3",
        name: "Information Communication Technology (BICT)",
        streams: ["Technology", "Physical Science", "Biological Science", "Commerce", "Arts"],
        universities: ["University of Sri Jayewardenepura", "University of Kelaniya", "University of Ruhuna", "Rajarata University", "South Eastern University", "University of Vavuniya", "University of Colombo", "Uva Wellassa University", "Eastern University"],
        vacancies: ["Network Engineer", "System Administrator", "Web Developer", "IT Support Specialist"]
    },

    // 6. Common Programs (Eligible for Multiple Streams)
    {
        id: "comm-1",
        name: "Law",
        streams: ["Arts", "Commerce", "Biological Science", "Physical Science"],
        universities: ["University of Colombo", "University of Peradeniya", "University of Jaffna"],
        vacancies: ["Lawyer", "Legal Advisor", "Judge", "Corporate Counsel"]
    },
    {
        id: "comm-2",
        name: "Architecture & Design",
        streams: ["Arts", "Biological Science", "Physical Science"],
        universities: ["University of Moratuwa"],
        vacancies: ["Architect", "Interior Designer", "Urban Planner", "Landscape Architect"]
    },
    {
        id: "comm-3",
        name: "Quantity Surveying",
        streams: ["Physical Science", "Technology", "Commerce"],
        universities: ["University of Moratuwa", "Sabaragamuwa University"],
        vacancies: ["Quantity Surveyor", "Cost Estimator", "Construction Consultant"]
    },
    {
        id: "comm-4",
        name: "Information Technology (IT) / MIT",
        streams: ["Physical Science", "Biological Science", "Commerce", "Arts", "Technology"],
        universities: ["University of Moratuwa", "University of Kelaniya", "South Eastern University"],
        vacancies: ["IT Consultant", "Business Analyst", "Software Developer", "IT Manager"]
    },
    {
        id: "comm-5",
        name: "Tourism & Hospitality Management",
        streams: ["Arts", "Commerce", "Biological Science", "Physical Science"],
        universities: ["Rajarata University", "Sabaragamuwa University"],
        vacancies: ["Hotel Manager", "Tour Operator", "Event Planner", "Resort Manager"]
    }
];

// --- Admin Database Override ---
// If the Administrator has modified the database via the Dashboard,
// we override the hard-coded `degreeData` array perfectly in-place by replacing the window reference.
(function initializeDatabase() {
    const adminLocalData = localStorage.getItem('futureParthData');
    if (adminLocalData) {
        try {
            const parsedData = JSON.parse(adminLocalData);
            if (Array.isArray(parsedData) && parsedData.length > 0) {
                // Override the global constant reference safely before other scripts load
                console.log("Future Parth: Loading data from Admin localStorage Database.");
                window.degreeData = parsedData;
            }
        } catch (e) {
            console.error("Failed to parse admin database overrides from localStorage.", e);
        }
    } else {
        // Initialize localStorage with the default data if it's completely empty
        // so the Admin Dashboard has a baseline to read from.
        localStorage.setItem('futureParthData', JSON.stringify(degreeData));
        window.degreeData = degreeData; // explicitly attach for global access
    }
})();

// Helper to determine if a student passes
const minimumZScores = {
    'Arts': 1.0,
    'Commerce': 1.1,
    'Physical Science': 1.2,
    'Biological Science': 1.3,
    'Technology': 1.0,
};
