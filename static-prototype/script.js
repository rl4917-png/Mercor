// ==================== SAMPLE PROJECT DATA ====================
// This array contains all the hard-coded project data that would normally come from a database

const projects = [
    {
        id: 0,
        tag: "Healthcare",
        title: "Medical AI Review",
        brief: "Help train AI models to analyze medical imaging and diagnostic data",
        fullDescription: "We're building an advanced AI system to assist radiologists in analyzing medical imaging data. We need experienced medical professionals to review AI-generated diagnoses, provide feedback on accuracy, and help train the model to recognize subtle patterns in X-rays, MRIs, and CT scans.",
        requirements: [
            "MD degree with radiology specialization",
            "5+ years of clinical experience in diagnostic imaging",
            "Strong attention to detail",
            "Ability to explain diagnostic reasoning clearly",
            "Comfortable working with digital annotation tools"
        ],
        skills: ["Radiology", "Diagnostics", "Medical Imaging"],
        duration: "3-6 months",
        commitment: "10-15 hours/week"
    },
    {
        id: 1,
        tag: "Legal",
        title: "Legal Contract QA",
        brief: "Review and annotate legal contracts to improve AI contract analysis",
        fullDescription: "We're developing an AI assistant that helps businesses review and draft legal contracts. We need experienced attorneys to evaluate the AI's contract analysis, identify potential issues it might miss, and provide feedback to improve its understanding of legal language and contract structures.",
        requirements: [
            "Juris Doctor (JD) or equivalent law degree",
            "5+ years practicing contract law",
            "Experience with M&A, commercial contracts, or corporate law",
            "Excellent analytical skills",
            "Bilingual (English/Chinese) preferred"
        ],
        skills: ["Contract Law", "Compliance", "Legal Analysis"],
        duration: "4-8 months",
        commitment: "8-12 hours/week"
    },
    {
        id: 2,
        tag: "Finance",
        title: "Financial Analysis Assistant",
        brief: "Train AI models to perform sophisticated financial analysis and forecasting",
        fullDescription: "Our AI financial analyst needs to understand complex financial models, market trends, and valuation methodologies. We're looking for experienced financial analysts to review AI-generated reports, evaluate financial projections, and help train the system to think like a seasoned analyst.",
        requirements: [
            "CFA, CPA, or equivalent certification preferred",
            "7+ years in financial analysis, investment banking, or equity research",
            "Strong understanding of financial modeling and valuation",
            "Experience with Chinese and international markets",
            "Proficiency in Excel and financial analysis tools"
        ],
        skills: ["Financial Modeling", "Analysis", "Valuation", "Forecasting"],
        duration: "6-12 months",
        commitment: "10-20 hours/week"
    },
    {
        id: 3,
        tag: "Engineering",
        title: "Code Review AI",
        brief: "Help AI understand code quality, security issues, and best practices",
        fullDescription: "We're training an AI to perform intelligent code reviews, identify security vulnerabilities, and suggest improvements. We need senior software engineers to evaluate the AI's code analysis, provide feedback on its suggestions, and help it learn industry best practices across different programming languages.",
        requirements: [
            "8+ years of software engineering experience",
            "Strong knowledge of multiple programming languages",
            "Experience with code review processes and tools",
            "Understanding of security best practices",
            "Familiarity with modern development workflows"
        ],
        skills: ["Software Engineering", "Security", "Code Review", "Best Practices"],
        duration: "3-6 months",
        commitment: "5-10 hours/week"
    },
    {
        id: 4,
        tag: "Manufacturing",
        title: "Quality Control AI",
        brief: "Train AI to identify defects and optimize manufacturing processes",
        fullDescription: "Our AI system is being trained to detect manufacturing defects and optimize production processes. We need manufacturing experts to evaluate the AI's defect detection accuracy, provide feedback on process optimization suggestions, and help train the system to understand complex manufacturing environments.",
        requirements: [
            "10+ years in manufacturing or quality control",
            "Experience with Six Sigma or Lean manufacturing",
            "Strong understanding of quality assurance processes",
            "Familiarity with manufacturing automation",
            "Ability to analyze production data"
        ],
        skills: ["Quality Assurance", "Process Optimization", "Manufacturing", "Six Sigma"],
        duration: "4-8 months",
        commitment: "8-15 hours/week"
    },
    {
        id: 5,
        tag: "Education",
        title: "Educational Content AI",
        brief: "Help AI create and evaluate educational materials and curricula",
        fullDescription: "We're developing an AI that creates personalized educational content and curricula. We need experienced educators to evaluate the quality of AI-generated content, provide feedback on pedagogical approaches, and help ensure the material is engaging, accurate, and appropriate for different learning levels.",
        requirements: [
            "Master's degree in Education or subject matter expertise",
            "7+ years of teaching or curriculum development experience",
            "Strong understanding of pedagogy and learning theories",
            "Experience with different age groups and learning styles",
            "Familiarity with educational technology"
        ],
        skills: ["Curriculum Design", "Pedagogy", "Educational Content", "Assessment"],
        duration: "6-12 months",
        commitment: "10-15 hours/week"
    },
    {
        id: 6,
        tag: "Marketing",
        title: "Marketing Strategy AI",
        brief: "Train AI to develop marketing strategies and analyze campaign performance",
        fullDescription: "Our AI marketing strategist needs to learn how to develop effective marketing campaigns, analyze performance metrics, and optimize strategies. We need senior marketing professionals to evaluate AI-generated marketing plans, provide feedback on campaign strategies, and help train the system to understand market dynamics.",
        requirements: [
            "8+ years in marketing strategy or brand management",
            "Experience with digital marketing and analytics",
            "Strong understanding of consumer behavior",
            "Track record of successful campaigns",
            "Bilingual (English/Chinese) preferred"
        ],
        skills: ["Strategy", "Analytics", "Digital Marketing", "Brand Management"],
        duration: "4-8 months",
        commitment: "8-12 hours/week"
    },
    {
        id: 7,
        tag: "Research",
        title: "Scientific Research AI",
        brief: "Help AI understand research methodologies and evaluate scientific papers",
        fullDescription: "We're training an AI to assist with scientific research by evaluating papers, identifying research gaps, and suggesting methodologies. We need experienced researchers to help the AI understand research quality, peer review standards, and scientific rigor across different disciplines.",
        requirements: [
            "PhD in a scientific field",
            "5+ years of research experience",
            "Published peer-reviewed papers",
            "Experience with grant writing and peer review",
            "Strong critical thinking and analytical skills"
        ],
        skills: ["Research Methods", "Peer Review", "Scientific Writing", "Data Analysis"],
        duration: "6-12 months",
        commitment: "10-15 hours/week"
    }
];

// ==================== MODAL FUNCTIONS ====================

// Open the project modal and display project details
function openProjectModal(projectId) {
    const project = projects[projectId];
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');

    // Build the modal content with project details
    modalBody.innerHTML = `
        <div class="modal-tag">${project.tag}</div>
        <h2>${project.title}</h2>
        <p>${project.fullDescription}</p>

        <h3>Requirements</h3>
        <ul>
            ${project.requirements.map(req => `<li>${req}</li>`).join('')}
        </ul>

        <h3>Key Skills</h3>
        <div class="project-skills" style="margin-top: 1rem;">
            ${project.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
        </div>

        <p style="margin-top: 2rem;">
            <strong>Duration:</strong> ${project.duration}<br>
            <strong>Time Commitment:</strong> ${project.commitment}
        </p>
    `;

    // Display the modal
    modal.style.display = 'block';

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

// Close the project modal
function closeProjectModal(event) {
    const modal = document.getElementById('projectModal');

    // Close if clicking on the background or the close button
    if (!event || event.target === modal || event.target.className === 'close') {
        modal.style.display = 'none';

        // Re-enable body scroll
        document.body.style.overflow = 'auto';
    }
}

// ==================== SMOOTH SCROLLING FOR ANCHOR LINKS ====================

// Add smooth scrolling for all anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Get all links that start with #
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Only handle internal links (not the modal close which uses onclick)
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ==================== KEYBOARD NAVIGATION ====================

// Close modal when pressing Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('projectModal');
        if (modal.style.display === 'block') {
            closeProjectModal();
        }
    }
});

// ==================== CONSOLE MESSAGE ====================

// Fun message for developers who open the console
console.log('%c👋 Welcome to AI Expert Platform!', 'color: #8b5cf6; font-size: 20px; font-weight: bold;');
console.log('%cInterested in building with us? Reach out at contact@aiexpertplatform.com', 'color: #a78bfa; font-size: 12px;');
