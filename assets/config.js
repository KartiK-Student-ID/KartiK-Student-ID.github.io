const CONFIG_PERSONAL = {
    name: 'Kartik Pandey',
    tagline: 'AI/ML Engineer | Building Intelligent Systems',
    location: 'Roorkee, Uttrakhand, India',
    email: 'kartikpandey.me@gmail.com',
    phone: '+91 936853####',
    website: 'https://kartikpandey.me/',
    avatar: 'https://github.com/kartikbhai23.png',
    roles: [
        'AI/ML Engineer',
        'Python Developer',
        'Machine Learning',
        
    ],
};

const CONFIG_SOCIALS = [
    { icon: 'fab fa-github', url: 'https://github.com/kartikbhai23', label: 'GitHub' },
    { icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/kartik-pandey23/', label: 'LinkedIn' },
    { icon: 'fab fa-instagram', url: 'https://www.instagram.com/kartik_pandey2375/', label: 'Instagram' }
];

const CONFIG_NAV = [
    { id: 'about', label: 'About', icon: 'fas fa-user' },
    { id: 'resume', label: 'Resume', icon: 'fas fa-file-lines' },
    { id: 'projects', label: 'Projects', icon: 'fas fa-folder-open' },
    { id: 'mywork', label: 'My Work', icon: 'fab fa-github' },
    { id: 'contact', label: 'Contact', icon: 'fas fa-paper-plane' },
];

const CONFIG_STATS = [
    { value: 5, suffix: '+', label: 'Projects Completed' },
    { value: 2, suffix: '+', label: 'Years Learning' },
    { value: 3, suffix: '+', label: 'Tools & Frameworks' },
    { value: 95, suffix: '%', label: 'Model Accuracy Achieved' },
];

const CONFIG_SERVICES = [
    { icon: 'fas fa-brain', title: 'Machine Learning', desc: 'End-to-end ML pipelines — data, training, evaluation, deployment.' },
    { icon: 'fas fa-magic', title: 'Deep Learning', desc: 'Building & learnig Projects.' },
    //{ icon: 'fas fa-robot', title: 'Agentic AI', desc: 'Multi-step autonomous agents that execute tasks end-to-end.' },
];

const CONFIG_EDUCATION = [
     {
        date: '2024 — 2027',
        title: 'Quantum University, Roorkee',
        body: 'B.Tech CSE — AI & ML specialization',
    },
    {
        date: '2021 — 2023',
        title: 'Uttarakhand Institute of Technical & Professional Education (Polytechnic)',
        body: 'Diploma in Mechanical Engineering',
    },
    {
        date: '2020 — 2021',
        title: 'Mothers Glory Public School',
        body: 'Intermediate — Science stream',
    },
    {
        date: '2018 — 2021',
        title: 'Mothers Glory Public School',
        body: 'Matriculation',
    },
];
const CONFIG_EXPERIENCE = [
    {
        date: 'May 2026 – June 2026',
        title: 'AI for Sustainability Virtual Intern',
        body: '1M1B, Virtual — Explored AI and Generative AI tools for sustainability through real-world case studies and hands-on learning.',
    },
     {
        date: 'June, 2025 – July, 2025',
        title: 'AI / ML Intern',
        body: 'SAMatrix, samatrix.io',
     },
    {
        date: 'July, 2023 – August, 2024',
        title: 'Junior Enginner',
        body: '1 year Internship in Mechanical Domain.',
    },
];

const CONFIG_SKILLS = [
    {
        group: 'Core AI/ML',
        items: [
            { name: 'Machine Learning', width: 90 },
            { name: 'Deep Learning', width: 60 },
            { name: 'Generative AI', width: 20 },
        ],
    },
    {
        group: 'Languages & Tools',
        items: [
            { name: 'Python', width: 95 },
            { name: 'Pandas & Numpy', width: 90 },
            { name: 'PowerBI', width: 85 },
        ],
    },
    {
        group: 'Frameworks',
        items: [
            { name: 'Streamlit', width: 80 },
            { name: 'Git', width: 75 },
            { name: 'UV', width: 82 },
        ],
    },
];

const CONFIG_TECH_STACK = [
    {
        group: 'AI/ML',
        chips: ['Python', 'Machine Learning', 'Deep Learning'],
    },
    {
        group: 'DevOps & Tools',
        chips: ['Git', 'UV'],
    }
];

const CONFIG_PROJECTS = [
    {
        name: 'Sky View - Weather Dashboard',
        cover: 'sky-view.png',
        category: 'API',
        github: 'https://github.com/kartikbhai23/Sky-View.git',
        demo: 'https://sky-view-rizo.onrender.com/',
        description: 'Real-time weather application fetching live data using OpenWeather API. Features current conditions, forecasts, and location-based weather information.',
    },
    {
        name: 'PageSense AI - Smart Page Assistant',
        cover: 'https://raw.githubusercontent.com/kartikbhai23/Pagesense-ai/main/screenshot/cover%20photo.png',
        category: 'AI',
        github: 'https://github.com/kartikbhai23/Pagesense-ai',
        demo: 'https://pagesense-ai.onrender.com/docs',
        description: 'An AI-powered Chrome extension that allows users to ask questions about the current webpage. Built using HTML, CSS, JavaScript, FastAPI, and Google Gemini, with a cloud-hosted backend for intelligent webpage understanding.',
    },
    {
        name: 'PneumoAI - Pneumonia Detection',
        cover: 'Pneumonia Detection.png',
        icon: 'fas fa-lungs',
        category: 'AI',
        github: 'https://github.com/kartikbhai23/PneumoAI-Hybrid-Deep-Learning',
        demo: 'https://pneumoai-hybrid-deep-learning.streamlit.app/',
        description: 'A hybrid deep-learning system for chest X-ray classification using DenseNet121 for feature extraction and BiLSTM for sequence learning. Includes a Streamlit interface with image upload, predictions, Grad-CAM visualizations, downloadable reports, and performance metrics.',
    },
    {
        name: 'Movie Recommendation System',
        cover: 'https://raw.githubusercontent.com/kartikbhai23/movie-recommendation-system/main/images/1.png',
        icon: 'fas fa-film',
        category: 'AI',
        github: 'https://github.com/kartikbhai23/movie-recommendation-system',
        demo: 'https://movie-recommendation-system-six-phi.vercel.app/',
        description: 'A full-stack AI-powered movie discovery app with personalized recommendations, movie search, likes, and detailed movie cards. Built with React (Vite), FastAPI, Python, Pandas, and scikit-learn.',
    },
    {
        name: 'Digit Recognition',
        cover: 'Digit Classification.png',
        icon: 'fas fa-brain',
        category: 'AI',
        github: 'https://github.com/kartikbhai23/Digit-Recognition',
        demo: 'https://kartikbhai23.github.io/Digit-Recognition/',
        description: 'A handwritten digit recognition application that uses a neural network to classify 28×28 pixel digit images. The input is flattened into 784 features, processed by a 64-unit hidden layer, and classified into 10 digit classes using softmax activation.',
    },
];

const CONFIG_GITHUB_USER = 'kartikbhai23';
const CONFIG_MAP_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55361.614822005315!2d77.85362601237544!3d29.86136305384657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390eb36e08b35119%3A0x798f5dc25ebd0a72!2sRoorkee%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1736681777777!5m2!1sen!2sin';
