// ==================== PROJECT DATA ====================
// Hard-coded sample data for all projects
// This is where you can edit project details without touching the HTML

const projectData = {
    medical: {
        title: "Medical AI Review",
        icon: "🏥",
        domain: "Healthcare",
        description: "We're building an AI system that can assist doctors with medical diagnosis. We need experienced medical professionals to review AI-generated diagnostic suggestions and provide feedback on accuracy, completeness, and clinical relevance.",
        requirements: [
            "Licensed medical doctor (MD or equivalent)",
            "5+ years of clinical experience",
            "Experience in diagnostic medicine",
            "Comfortable working with AI/technology tools"
        ],
        commitment: "10-15 hours per week, flexible scheduling",
        compensation: "Competitive hourly rate based on specialty"
    },
    legal: {
        title: "Legal Contract QA",
        icon: "⚖️",
        domain: "Legal",
        description: "Train our AI to understand complex legal contracts and identify key clauses, risks, and obligations. We need corporate lawyers to review AI-generated contract analysis and provide expert feedback on legal interpretation.",
        requirements: [
            "Licensed attorney specializing in corporate law",
            "Experience with contract review and negotiation",
            "3+ years in corporate legal practice",
            "Understanding of M&A, licensing, or commercial contracts"
        ],
        commitment: "5-10 hours per week, fully remote",
        compensation: "Premium rates for legal expertise"
    },
    finance: {
        title: "Financial Analysis Assistant",
        icon: "💰",
        domain: "Finance",
        description: "Help fine-tune AI models on financial modeling, valuation, and investment analysis. We're looking for finance professionals to validate AI-generated financial reports and provide feedback on modeling approaches.",
        requirements: [
            "Background in investment banking, private equity, or financial analysis",
            "Strong financial modeling skills (DCF, LBO, comps)",
            "CFA or MBA preferred",
            "Experience with Excel and financial software"
        ],
        commitment: "8-12 hours per week",
        compensation: "Competitive compensation based on experience"
    },
    engineering: {
        title: "Code Review Agent",
        icon: "⚙️",
        domain: "Software Engineering",
        description: "Improve our AI's ability to review code, identify bugs, and suggest improvements. Senior engineers will review AI-generated code reviews and provide feedback on technical accuracy and best practices.",
        requirements: [
            "Senior software engineer (5+ years experience)",
            "Strong understanding of code review best practices",
            "Experience with multiple programming languages",
            "Familiarity with system design and architecture"
        ],
        commitment: "10-15 hours per week, asynchronous work",
        compensation: "Standard market rates for senior engineers"
    },
    research: {
        title: "Scientific Research Assistant",
        icon: "🔬",
        domain: "Academic Research",
        description: "Train AI to understand scientific literature, experimental design, and research methodologies. PhD researchers will evaluate AI's comprehension of papers and provide expert feedback.",
        requirements: [
            "PhD in relevant scientific field",
            "Published research experience",
            "Strong understanding of research methodology",
            "Expertise in STEM fields preferred"
        ],
        commitment: "5-10 hours per week, flexible",
        compensation: "Academic-friendly rates with flexible scheduling"
    },
    marketing: {
        title: "Marketing Strategy AI",
        icon: "📊",
        domain: "Marketing",
        description: "Help AI understand effective marketing strategies, campaign planning, and growth tactics. Experienced marketers will review AI-generated marketing plans and provide strategic feedback.",
        requirements: [
            "5+ years in growth marketing or marketing strategy",
            "Track record of successful campaigns",
            "Experience with digital marketing and analytics",
            "Understanding of brand positioning and messaging"
        ],
        commitment: "8-10 hours per week",
        compensation: "Competitive consulting rates"
    },
    supply: {
        title: "Supply Chain Optimization",
        icon: "🚚",
        domain: "Operations",
        description: "Improve AI understanding of logistics, supply chain management, and operational efficiency. Operations experts will validate AI recommendations for supply chain optimization.",
        requirements: [
            "Background in operations, supply chain, or logistics",
            "Experience with process optimization",
            "Understanding of logistics software and systems",
            "5+ years in operations management"
        ],
        commitment: "10-12 hours per week",
        compensation: "Market-rate compensation for operations expertise"
    },
    education: {
        title: "Educational Content AI",
        icon: "📚",
        domain: "Education",
        description: "Train AI to create effective educational content and learning materials. Experienced educators will review AI-generated lesson plans and provide pedagogical feedback.",
        requirements: [
            "Teaching experience (5+ years)",
            "Curriculum design experience",
            "Understanding of learning theory and pedagogy",
            "Experience with diverse student populations"
        ],
        commitment: "6-10 hours per week, flexible scheduling",
        compensation: "Fair compensation for educational expertise"
    }
};

// ==================== MODAL FUNCTIONALITY ====================
// Handle opening and closing of project detail modals

// Get modal element
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-btn');

// Get all project cards
const projectCards = document.querySelectorAll('.project-card');

// Add click event to each project card
projectCards.forEach(card => {
    card.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        const project = projectData[projectId];

        // Build modal content with project details
        const modalContent = `
            <div style="text-align: center; margin-bottom: 2rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">${project.icon}</div>
                <h2>${project.title}</h2>
                <p style="color: #667eea; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; font-size: 0.9rem;">${project.domain}</p>
            </div>

            <h3>About This Project</h3>
            <p>${project.description}</p>

            <h3>What We're Looking For</h3>
            <ul>
                ${project.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>

            <h3>Time Commitment</h3>
            <p>${project.commitment}</p>

            <h3>Compensation</h3>
            <p>${project.compensation}</p>

            <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1);">
                <p style="text-align: center; color: #b0b0b0; font-size: 0.95rem;">
                    Interested? Reach out to us at <strong style="color: #667eea;">hello@expertai.com</strong>
                </p>
            </div>
        `;

        // Insert content and show modal
        modalBody.innerHTML = modalContent;
        modal.style.display = 'block';

        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
    });
});

// Close modal when clicking the X button
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ==================== SMOOTH SCROLL ====================
// Enhance smooth scrolling for navigation links (already handled by CSS, but this adds extra polish)

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== FADE-IN ANIMATION ON SCROLL ====================
// Optional: Add subtle fade-in effects as users scroll down the page

// Uncomment this section if you want fade-in animations
/*
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all major sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});
*/

console.log('✨ ExpertAI Platform Loaded Successfully!');
