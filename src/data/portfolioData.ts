export interface PersonalInfo {
  name: string;
  title: string;
  intro: string;
  email: string;
  socials: {
    linkedin: string;
    github: string;
  };
}

export interface ToolTechnology {
  name: string;
  details: string[];
}

export interface TechnicalSkills {
  toolsAndTechnologies: ToolTechnology[];
}

export interface Language {
  name: string;
  level: string;
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  responsibilities: string[];
}

export interface Service {
  iconKey: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  tools: string[];
  // liveDemo: string;
  // github: string;
  image: string;
}

export interface Degree {
  degree: string;
  field: string;
  institution: string;
  duration: string;
  description: string;
  gpa: string;
}

// export interface Certification {
//   name: string;
//   issuer: string;
//   year: string;
// }

export interface EducationData {
  degrees: Degree[];
  // certifications: Certification[];
}

export interface Course {
  name: string;
  platform: string;
  // instructor: string;
  // description: string;
  duration: string;
  // link: string;
}

export interface WhyWorkWithMeItem {
  title: string;
  description: string;
}

export interface AboutMe {
  image: string;
  summary: string;
  whyWorkWithMe: WhyWorkWithMeItem[];
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  technicalSkills: TechnicalSkills;
  softSkills: string[];
  languages: Language[];
  experience: Experience[];
  services: Service[];
  projects: Project[];
  education: EducationData;
  courses: Course[];
  aboutMe: AboutMe;
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Ahmed Ibrahim AboAlhoda",
    title: "Data Analyst",
    intro:
      "Turning business questions into informed decisions through data. Specialized in transforming complex datasets into actionable insights that drive growth and efficiency.",
    email: "ahmedaboalhoda9@gmail.com",
    socials: {
      linkedin: "https://www.linkedin.com/in/ahmed-aboalhoda-343112309",
      github: "https://github.com/AhmedAboAlhoda9",
    },
  },
  technicalSkills: {
    toolsAndTechnologies: [
      {
        name: "Excel",
        details: ["Power Query", "Pivot Tables", "Data Cleaning", "Dashboards"],
      },
      {
        name: "Power BI",
        details: ["Data Modeling", "DAX", "Interactive Dashboards"],
      },
      {
        name: "Tableau",
        details: ["Dashboards", "Data Visualization", "Filters & Calculations"],
      },
      {
        name: "SQL / MySQL",
        details: [
          "Joins",
          "Aggregation",
          "Data Extraction",
          "Window Functions",
        ],
      },
      {
        name: "Python",
        details: [
          "Pandas",
          "NumPy",
          "Data Cleaning",
          "Data Analysis",
          "Visualization",
        ],
      },
      {
        name: "Networking",
        details: [
          "TCP/IP",
          "Routing",
          "Switching",
          "DHCP",
          "DNS",
          "CCNA-level knowledge",
        ],
      },
      {
        name: "Operating Systems",
        details: ["Windows 10/11", "Windows Server 2016/2019"],
      },
      {
        name: "Other Tools",
        details: ["Git & GitHub", "Command Line (CMD)"],
      },
    ],
  },
  softSkills: [
    "Analytical & Critical Thinking",
    "Dashboard Design & Data Storytelling & Report Writing",
    "Data Cleaning & Data Exploration & Statistical Analysis & Problem Solving",
    "Communication Skills & Business Understanding",
    "Attention to Detail, Time Management",
    "Collaboration & Teamwork",
    "Adaptability & Continuous Learning Mindset",
  ],

  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Professional Working Proficiency" },
  ],

  experience: [
    {
      title: "Junior IT Specialist",
      company: "Asgatech",
      duration: "December 2025 – Present",
      responsibilities: [
        "Provide technical support and troubleshoot hardware/software issues",
        "Assist in maintaining IT systems and infrastructure",
        "Monitor system performance and ensure smooth operations",
        "Support internal teams with technical solutions",
        "Help in managing databases and basic data-related tasks",
        "Collaborate with team members to improve system efficiency",
      ],
    },
  ],

  services: [
    {
      iconKey: "database",
      title: "Data Cleaning & Data Wrangling",
      subtitle: "Clean and Manipulate Data",
      description:
        "Turning messy, complex datasets into structured, reliable information. Every detail is checked so analysis starts on solid ground.",
    },
    {
      iconKey: "trendingUp",
      title: "Insights & Business Analysis",
      subtitle: "Helping businesses make decisions with confidence",
      description:
        "Analyzing trends, patterns, and opportunities to uncover insights that support confident decision-making.",
    },
    {
      iconKey: "gitBranch",
      title: "Data Modeling & Forecasting",
      subtitle: "Structuring and defining relationships between data elements",
      description:
        "Building models to uncover relationships, predict outcomes, and support strategic planning.",
    },
    {
      iconKey: "barChart3",
      title: "Dashboards & Visualization",
      subtitle: "Creating interactive dashboards",
      description:
        "Designing dashboards in Power BI, Excel, and Cognos that clearly communicate insights and drive action.",
    },
  ],

  projects: [
    {
      title: "Phone Brand Market Dashboard",
      description:
        "This dashboard analyzes smartphone market data including pricing, brand performance, and product ratings. It helps identify trends in smartphone pricing and market share across different brands.",
      tools: ["Excel", "Power Query", "Power Pivot", "DAX"],
      // liveDemo: "https://example.com/demo3",
      // github: "https://github.com/example/project3",
      image: "/public/projects/Dashboard3/Phone_Brand_Dashboard.png",
    },
    {
      title: "Executive Banking Overview",
      description:
        "The Executive Banking Dashboard provides a high-level view of banking performance. It focuses on customer activity, transaction trends, and loan distribution to help financial stakeholders understand key business metrics.",
      tools: ["Excel", "DAX", "Power Query", "Power Pivot"],
      // liveDemo: "https://example.com/demo2",
      // github: "https://github.com/example/project2",
      image: "/public/projects/Dashboard2/Executive_Banking_Overview.png",
    },
    {
      title: "Sales Performance Dashboard",
      description:
        "This dashboard analyzes sales performance between 2014 and 2017, focusing on monthly sales trends, profit distribution, and category performance.",
      tools: ["Excel", "DAX", "Power Query", "Power Pivot"],
      // liveDemo: "https://example.com/demo1",
      // github: "https://github.com/example/project1",
      image: "/public/projects/Dashboard1/Sales_Dashboard.png",
    },

    // {
    //   title: "Inventory Optimization Model",
    //   description:
    //     "Statistical forecasting model built in Python to optimize inventory levels. Implemented time series analysis and predictive modeling, reducing stockouts by 40% while decreasing holding costs.",
    //   tools: ["Python", "Prophet", "NumPy", "Plotly"],
    //   liveDemo: "https://example.com/demo4",
    //   github: "https://github.com/example/project4",
    //   image:
    //     "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop",
    // },
    // {
    //   title: "HR Analytics Dashboard",
    //   description:
    //     "Interactive Tableau dashboard tracking employee metrics, turnover rates, and performance indicators. Enabled HR team to identify retention risks and optimize recruitment strategies.",
    //   tools: ["Tableau", "SQL", "Excel", "Python"],
    //   // liveDemo: "https://example.com/demo5",
    //   // github: "https://github.com/example/project5",
    //   image:
    //     "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=500&fit=crop",
    // },
    // {
    //   title: "Market Basket Analysis",
    //   description:
    //     "Association rule mining project using Apriori algorithm to discover product purchase patterns. Insights led to strategic product placement and bundling, increasing cross-sell revenue by 28%.",
    //   tools: ["Python", "MLxtend", "Pandas", "Seaborn"],
    //   // liveDemo: "https://example.com/demo6",
    //   // github: "https://github.com/example/project6",
    //   image:
    //     "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=800&h=500&fit=crop",
    // },
    // {
    //   title: "Web Analytics Report",
    //   description:
    //     "Comprehensive web analytics solution using Google Analytics data. Built custom reports in Data Studio tracking user behavior, conversion funnels, and campaign performance.",
    //   tools: ["Google Analytics", "Data Studio", "SQL", "BigQuery"],
    //   // liveDemo: "https://example.com/demo7",
    //   // github: "https://github.com/example/project7",
    //   image:
    //     "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=500&fit=crop",
    // },
    // {
    //   title: "Churn Prediction Model",
    //   description:
    //     "Machine learning classification model to predict customer churn with 87% accuracy. Implemented in Python using logistic regression and random forest algorithms with feature engineering.",
    //   tools: ["Python", "Scikit-learn", "XGBoost", "SHAP"],
    //   // liveDemo: "https://example.com/demo8",
    //   // github: "https://github.com/example/project8",
    //   image:
    //     "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    // },
  ],

  education: {
    degrees: [
      {
        degree: "Bachelor of Computers and Artificial Intelligence",
        field: "Scientific Computing",
        institution: "Benha University",
        duration: "2020 - 2024",
        description:
          "I Studied Statistics and Probability for data analysis and decision-making. Learned Database Management using MySQL and SQL. Python programming applied in AI and data-related tasks. Developed strong analytical thinking and problem-solving skills through academic projects. Graduation Project: Text Summarization using NLP and algorithmic summarization",
        gpa: "3.0/4.0",
      },
    ],

    // certifications: [
    //   {
    //     name: "Microsoft Certified: Data Analyst Associate",
    //     issuer: "Microsoft",
    //     year: "2023",
    //   },
    //   {
    //     name: "Tableau Desktop Specialist",
    //     issuer: "Tableau",
    //     year: "2022",
    //   },
    //   {
    //     name: "Google Data Analytics Professional Certificate",
    //     issuer: "Google",
    //     year: "2021",
    //   },
    //   {
    //     name: "IBM Data Science Professional Certificate",
    //     issuer: "IBM",
    //     year: "2021",
    //   },
    // ],
  },
  courses: [
    {
      name: "CCNA (Cisco Certified Network Associate)",
      platform: "Cisco",
      // instructor: "University of Michigan",
      // description: "Comprehensive course covering advanced Python techniques for data analysis, including NumPy, Pandas, and statistical modeling.",
      duration: "24 weeks",
      // link: "https://coursera.org",
    },
    {
      name: "ICDL ( International Certification of Digital Literacy)",
      platform: "Microsoft",
      // instructor: "Microsoft Team",
      // description:"In-depth training on creating professional dashboards and reports in Power BI, including DAX formulas and data modeling.",
      duration: "8 weeks",
      // link: "https://udemy.com",
    },
    {
      name: "MCSA (Microsoft Certified solutions Associate)",
      platform: "Microsoft",
      // instructor: "Microsoft Team",
      // description:"In-depth training on creating professional dashboards and reports in Power BI, including DAX formulas and data modeling.",
      duration: "4 weeks",
      // link: "https://udemy.com",
    },
    {
      name: "Ai & Internet Of Things",
      platform: "NTI (National Telecommunication Institute)",
      // instructor: "NTI Team",
      // description:"Hands-on SQL training covering complex queries, joins, subqueries, and database optimization for data analysis.",
      duration: "12 weeks",
      // link: "https://datacamp.com",
    },
    // {
    //   name: "Machine Learning Specialization",
    //   platform: "Coursera",
    //   instructor: "Stanford University",
    //   description:
    //     "Foundational machine learning course covering supervised and unsupervised learning, neural networks, and best practices.",
    //   duration: "11 weeks",
    //   link: "https://coursera.org",
    // },
    // {
    //   name: "Tableau Desktop Specialist Certification",
    //   platform: "Tableau",
    //   instructor: "Tableau Learning",
    //   description:
    //     "Official Tableau training preparing for the Desktop Specialist certification, covering all core visualization techniques.",
    //   duration: "8 hours",
    //   link: "https://tableau.com",
    // },
    // {
    //   name: "Excel for Data Analysis",
    //   platform: "LinkedIn Learning",
    //   instructor: "Curt Frye",
    //   description:
    //     "Advanced Excel techniques including Power Query, Power Pivot, VBA macros, and complex formulas for data analysis.",
    //   duration: "5 hours",
    //   link: "https://linkedin.com/learning",
    // },
    // {
    //   name: "Statistics for Data Science",
    //   platform: "edX",
    //   instructor: "MIT",
    //   description:
    //     "Rigorous statistics course covering probability theory, hypothesis testing, regression analysis, and statistical inference.",
    //   duration: "10 weeks",
    //   link: "https://edx.org",
    // },
    // {
    //   name: "Data Cleaning and Preparation",
    //   platform: "Udacity",
    //   instructor: "Udacity Team",
    //   description:
    //     "Practical course on data wrangling techniques, handling missing data, outlier detection, and data quality assurance.",
    //   duration: "3 weeks",
    //   link: "https://udacity.com",
    // },
  ],

  aboutMe: {
    image: "/public/bio/Bio image.jpg",
    summary:
      "I am an IT Junior Specialist transitioning into Data Analysis, with a strong interest in turning data into meaningful insights that support better decision-making. I have a solid IT background and I am building my skills in tools such as Excel, Power BI, SQL, and data visualization. I enjoy analyzing data, identifying trends, and creating clear reports and dashboards. My goal is to grow as a Data Analyst and help businesses make data-driven decisions efficiently",
    whyWorkWithMe: [
      {
        title: "Detail-Oriented",
        description:
          "Meticulous attention to data quality and accuracy ensures reliable insights every time.",
      },
      {
        title: "Business-Focused",
        description:
          "I translate technical findings into clear business recommendations that drive action.",
      },
      {
        title: "Continuous Learner",
        description:
          "Always staying current with the latest tools and techniques in data analytics.",
      },
      {
        title: "Collaborative",
        description:
          "Strong communicator who works effectively with cross-functional teams.",
      },
    ],
  },
};