// Site content (moved here from the Django database export, portfolio-data.json).
// Edit and push: the site rebuilds itself. Dates are "YYYY-MM-DD"; null end_date means "Present".

export type Profile = {
    about_me: string[]
    name: string
    address: string
    nationality: string
    university: string
    program: string
    year: string
    focus: string
    languages: string[]
}

export type Skill = { name: string, category: string, proficiency: number, currently_learning: boolean }

export type Project = {
    name: string
    category: string
    languages: string[]
    description: string
    github_url: string
    live_url: string
}

export type Experience = {
    name: string
    category: string
    organisation: string
    description: string
    start_date: string
    end_date: string | null
}

export type Education = {
    school: string
    program: string
    location: string
    status: string
    start_date: string
    end_date: string | null
    coursework: string[]
}

// A step with no start_date is a goal, shown last as "Next".
export type JourneyStep = {
    title: string
    institution: string
    description: string
    start_date: string | null
    end_date: string | null
}

export const profile: Profile = {
    "about_me": [
        "I'm Regis, a Computer Science student at Ashesi University in Ghana, originally from Ngororero, Western Province, Rwanda. I'm a MasterCard Foundation Scholar and a graduate of the Aspire Leaders Program, committed to using technology as a force for good across Africa.",
        "My mission is to build AI-powered tools that solve real problems — from weather prediction models for subsistence farmers in Rwanda to data systems that empower communities across the continent. I believe that the most impactful technology is built close to the people who need it.",
        "Beyond code, I serve as CMO and Developer on Annotate, a research workspace startup, and serve in Youths For Change at Ashesi, where we run digital skills training and community outreach programs. I play guitar and some games when the code needs to breathe."
    ],
    "name": "Regis Alain Udahemuka",
    "address": "Accra, Ghana",
    "nationality": "Rwanda 🇷🇼",
    "university": "Ashesi University",
    "program": "BSc. Computer Science",
    "year": "Sophomore",
    "focus": "",
    "languages": [
        "English",
        "Kinyarwanda"
    ]
}

export const skills: Skill[] = [
    {
        "name": "Python",
        "category": "programming",
        "proficiency": 65,
        "currently_learning": false
    },
    {
        "name": "JavaScript",
        "category": "programming",
        "proficiency": 55,
        "currently_learning": false
    },
    {
        "name": "TypeScript",
        "category": "programming",
        "proficiency": 50,
        "currently_learning": false
    },
    {
        "name": "Java",
        "category": "programming",
        "proficiency": 40,
        "currently_learning": false
    },
    {
        "name": "SQL",
        "category": "programming",
        "proficiency": 45,
        "currently_learning": false
    },
    {
        "name": "Data Analysis",
        "category": "AI and data science",
        "proficiency": 75,
        "currently_learning": false
    },
    {
        "name": "Machine Learning",
        "category": "AI and data science",
        "proficiency": 50,
        "currently_learning": false
    },
    {
        "name": "Data Visualization",
        "category": "AI and data science",
        "proficiency": 70,
        "currently_learning": false
    },
    {
        "name": "Pandas / Numpy",
        "category": "AI and data science",
        "proficiency": 75,
        "currently_learning": false
    },
    {
        "name": "Deep Learning",
        "category": "AI and data science",
        "proficiency": 30,
        "currently_learning": false
    },
    {
        "name": "React",
        "category": "web_development",
        "proficiency": 70,
        "currently_learning": false
    },
    {
        "name": "HTML / CSS",
        "category": "web_development",
        "proficiency": 80,
        "currently_learning": false
    },
    {
        "name": "ExpressAPI",
        "category": "web_development",
        "proficiency": 50,
        "currently_learning": false
    },
    {
        "name": "Bootstrap",
        "category": "web_development",
        "proficiency": 45,
        "currently_learning": false
    },
    {
        "name": "Git",
        "category": "tools",
        "proficiency": 100,
        "currently_learning": false
    },
    {
        "name": "GitHub",
        "category": "tools",
        "proficiency": 100,
        "currently_learning": false
    },
    {
        "name": "Jupyter",
        "category": "tools",
        "proficiency": 50,
        "currently_learning": false
    },
    {
        "name": "Figma",
        "category": "tools",
        "proficiency": 50,
        "currently_learning": false
    },
    {
        "name": "Excel",
        "category": "tools",
        "proficiency": 50,
        "currently_learning": false
    },
    {
        "name": "Firebase",
        "category": "tools",
        "proficiency": 50,
        "currently_learning": false
    },
    {
        "name": "TensorFlow",
        "category": "tools",
        "proficiency": 0,
        "currently_learning": true
    },
    {
        "name": "R",
        "category": "tools",
        "proficiency": 0,
        "currently_learning": true
    },
    {
        "name": "Power BI",
        "category": "AI and data science",
        "proficiency": 0,
        "currently_learning": true
    },
    {
        "name": "Tableau",
        "category": "AI and data science",
        "proficiency": 0,
        "currently_learning": true
    }
]

// The featured project (AshesiScore) lives in site.ts.
export const projects: Project[] = [
    {
        "name": "Business Sales Performance Dashboard",
        "category": "Sales Analytics",
        "languages": [
            "Python",
            "R",
            "React",
            "Data Science"
        ],
        "description": "End-to-end analytics pipeline on the Online Retail Kaggle dataset. Python for preprocessing, R for statistical modeling, React + Recharts for an interactive dashboard. Built during a Data Science internship at Future Interns.",
        "github_url": "",
        "live_url": ""
    },
    {
        "name": "Annotate — Research Companion",
        "category": "Research Workspace",
        "languages": [
            "React",
            "Browser Extension",
            "Startup"
        ],
        "description": "Co-founding member, CMO, and frontend developer on Annotate — an all-in-one research workspace featuring spatial memory mapping, context recall, and session replay. Targeting students who lose knowledge between sessions.",
        "github_url": "",
        "live_url": ""
    }
]

export const experience: Experience[] = [
    {
        "name": "Community Track Intern",
        "category": "Community Internship",
        "organisation": "Codetopia Community",
        "start_date": "2026-06-01",
        "end_date": null,
        "description": "Contributing to one of Ghana's developer communities — supporting events, open-source contributions, content, and developer engagement across the Codetopia community."
    },
    {
        "name": "Data Science & Analytics Intern",
        "category": "Internship",
        "organisation": "Future Interns — Remote",
        "start_date": "2026-05-01",
        "end_date": "2026-06-01",
        "description": "Built a full business sales performance analytics project using Python for data preprocessing, R for statistical analysis, and React for an interactive dashboard. CIN ID: FIT/MAY26/DS18653."
    },
    {
        "name": "Youths For Change",
        "category": "Leadership · Community",
        "organisation": "Ashesi University",
        "start_date": "2026-01-01",
        "end_date": null,
        "description": "Co-leading a student-driven initiative focused on digital skills training for underserved communities and menstrual hygiene education outreach programs across Berekuso."
    },
    {
        "name": "CMO & Frontend Developer",
        "category": "Startup · Leadership",
        "organisation": "Annotate Research Workspace",
        "start_date": "2025-09-15",
        "end_date": null,
        "description": "Co-founder responsible for go-to-market strategy, customer research, and React frontend development. Designed the brand identity and led the GTM pitch. Building the browser extension component in JavaScript."
    }
]

export const education: Education[] = [
    {
        "school": "Ashesi University",
        "program": "BSc. Computer Science",
        "location": "Berekuso, Eastern Region, Ghana",
        "status": "MasterCard Foundation Scholar",
        "start_date": "2025-09-07",
        "end_date": "2029-05-31",
        "coursework": [
            "Data Structures",
            "Algorithms",
            "Calculus",
            "Linear Algebra",
            "Data Science",
            "OOP (Java)",
            "Discrete Math",
            "Leadership"
        ]
    },
    {
        "school": "Aspire Leaders Program",
        "program": "Leadership Program",
        "location": "Cohort 1, 2026",
        "status": "Graduate",
        "start_date": "2026-02-01",
        "end_date": "2026-04-01",
        "coursework": [
            "Servant Leadership",
            "Community Impact",
            "Career Development",
            "Global Perspective"
        ]
    }
]

export const journey: JourneyStep[] = [
    {
        "title": "High School",
        "institution": "College Saint Andre, Rwanda",
        "description": "Completed secondary education and began exploring programming and technology independently.",
        "start_date": "2021-09-01",
        "end_date": "2024-08-01"
    },
    {
        "title": "BSc. Computer Science",
        "institution": "Ashesi University · MasterCard Foundation Scholar",
        "description": "Building foundations in CS while working on real-world projects in data science, web development, and AI research.",
        "start_date": "2025-09-04",
        "end_date": null
    },
    {
        "title": "Aspire Leaders Program",
        "institution": "Cohort 1, 2026",
        "description": "Developed leadership frameworks and community impact skills alongside exceptional peers from across Africa.",
        "start_date": "2026-02-04",
        "end_date": "2026-04-07"
    },
    {
        "title": "Future Interns",
        "institution": "Internship: Data Science & Analytics",
        "description": "Successfully completed a 1-month internship program in Data Science & Analytics at Future Interns from May-2026 to June-2026.",
        "start_date": "2026-05-01",
        "end_date": "2026-06-01"
    },
    {
        "title": "Codetopia Community",
        "institution": "Internship: Projects and Open-source",
        "description": "Completed a 2-month internship at Codetopia community. I mastered source control (Git, GitHub) which suits me well for collaboration.",
        "start_date": "2026-06-01",
        "end_date": "2026-08-01"
    },
    {
        "title": "AI/ML Engineer",
        "institution": "Focused on African challenges",
        "description": "Building crop disease detection, weather prediction, and community intelligence systems for farmers in my home region.",
        "start_date": null,
        "end_date": null
    }
]
