// ========================================
// SAMPLE PROJECT DATA (hard-coded)
// ========================================

const projects = [
    {
        id: 1,
        title: "Medical AI Review",
        icon: "🏥",
        shortDescription: "Help train AI models to understand medical diagnoses and treatment recommendations.",
        fullDescription: "We're building an AI assistant for healthcare providers. We need experienced doctors and medical professionals to review AI-generated diagnostic suggestions and treatment plans. Your feedback will directly improve the model's accuracy and safety in medical contexts.",
        skills: ["Medical Diagnosis", "Clinical Experience", "Patient Care"],
        details: {
            duration: "Flexible, ongoing",
            commitment: "5-10 hours per week",
            compensation: "$80-120 per hour",
            requirements: "MD or equivalent, 5+ years clinical experience"
        }
    },
    {
        id: 2,
        title: "Legal Contract QA",
        icon: "⚖️",
        shortDescription: "Review AI-generated contract analysis and legal document summaries.",
        fullDescription: "Our AI model analyzes legal contracts and identifies potential issues. We need experienced lawyers to validate the AI's findings, identify missed issues, and provide feedback on legal reasoning. Your expertise will help make legal services more accessible.",
        skills: ["Contract Law", "Legal Analysis", "Risk Assessment"],
        details: {
            duration: "Project-based",
            commitment: "10-15 hours per week",
            compensation: "$100-150 per hour",
            requirements: "JD and bar admission, 3+ years contract law experience"
        }
    },
    {
        id: 3,
        title: "Financial Analysis Assistant",
        icon: "💰",
        shortDescription: "Train AI to understand financial statements, market analysis, and investment strategies.",
        fullDescription: "We're developing an AI that helps investors analyze financial data and market trends. We need finance professionals to review AI-generated financial analyses, validate calculations, and provide feedback on investment reasoning.",
        skills: ["Financial Analysis", "Investment Strategy", "Market Research"],
        details: {
            duration: "3-6 months",
            commitment: "8-12 hours per week",
            compensation: "$90-140 per hour",
            requirements: "CFA or MBA in Finance, 5+ years experience in financial analysis"
        }
    },
    {
        id: 4,
        title: "Engineering Code Review AI",
        icon: "💻",
        shortDescription: "Help AI understand code quality, architecture patterns, and best practices.",
        fullDescription: "Our AI reviews code for quality, security, and best practices. We need senior engineers to evaluate the AI's code reviews, identify false positives/negatives, and teach the model about architectural patterns and engineering trade-offs.",
        skills: ["Software Engineering", "Code Review", "System Design"],
        details: {
            duration: "Ongoing",
            commitment: "5-15 hours per week",
            compensation: "$70-110 per hour",
            requirements: "5+ years software engineering experience, system design expertise"
        }
    },
    {
        id: 5,
        title: "Educational Content Validation",
        icon: "📚",
        shortDescription: "Review AI-generated educational materials for accuracy and pedagogical effectiveness.",
        fullDescription: "We're building an AI tutor that creates personalized educational content. We need experienced educators to review AI-generated lessons, identify misconceptions, and provide feedback on teaching effectiveness.",
        skills: ["Teaching", "Curriculum Development", "Pedagogy"],
        details: {
            duration: "Flexible",
            commitment: "5-10 hours per week",
            compensation: "$50-80 per hour",
            requirements: "Teaching certification, 3+ years classroom experience"
        }
    },
    {
        id: 6,
        title: "Marketing Copy Optimization",
        icon: "📢",
        shortDescription: "Train AI to write compelling marketing copy that converts.",
        fullDescription: "Our AI generates marketing copy for various industries and channels. We need experienced marketers to evaluate the AI's copy for persuasiveness, brand voice alignment, and conversion potential.",
        skills: ["Copywriting", "Marketing Strategy", "Brand Voice"],
        details: {
            duration: "Project-based",
            commitment: "10-20 hours per week",
            compensation: "$60-100 per hour",
            requirements: "5+ years marketing experience, proven track record of successful campaigns"
        }
    },
    {
        id: 7,
        title: "Customer Support AI Training",
        icon: "🎧",
        shortDescription: "Help AI learn to handle customer support interactions with empathy and efficiency.",
        fullDescription: "We're training an AI to handle customer support conversations across multiple industries. We need experienced customer support professionals to review AI responses for tone, accuracy, and problem-solving effectiveness.",
        skills: ["Customer Service", "Communication", "Problem Solving"],
        details: {
            duration: "Ongoing",
            commitment: "10-15 hours per week",
            compensation: "$40-70 per hour",
            requirements: "3+ years customer support experience, preferably in leadership role"
        }
    },
    {
        id: 8,
        title: "Supply Chain Optimization",
        icon: "📦",
        shortDescription: "Review AI recommendations for logistics, inventory, and supply chain decisions.",
        fullDescription: "Our AI optimizes supply chain operations and logistics planning. We need supply chain experts to validate AI recommendations, identify operational constraints the AI might miss, and provide real-world feedback.",
        skills: ["Supply Chain Management", "Logistics", "Operations"],
        details: {
            duration: "3-6 months",
            commitment: "8-15 hours per week",
            compensation: "$70-110 per hour",
            requirements: "5+ years supply chain management experience, CSCP or similar certification preferred"
        }
    }
];

// ========================================
// GENERATE PROJECT CARDS
// ========================================

function generateProjectCards() {
    const projectsGrid = document.querySelector('.projects-grid');

    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.onclick = () => openModal(project);

        card.innerHTML = `
            <div class="project-header">
                <div class="project-icon">${project.icon}</div>
                <h3 class="project-title">${project.title}</h3>
            </div>
            <p class="project-description">${project.shortDescription}</p>
            <div class="project-tags">
                ${project.skills.map(skill => `<span class="project-tag">${skill}</span>`).join('')}
            </div>
        `;

        projectsGrid.appendChild(card);
    });
}

// ========================================
// MODAL FUNCTIONALITY
// ========================================

function openModal(project) {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalSkills = document.getElementById('modalSkills');
    const modalDetails = document.getElementById('modalDetails');

    // Set modal content
    modalTitle.textContent = project.icon + ' ' + project.title;
    modalDescription.textContent = project.fullDescription;

    // Set skills
    modalSkills.innerHTML = `
        <h3>Required Skills</h3>
        <div class="tags">
            ${project.skills.map(skill => `<span class="tag">${skill}</span>`).join('')}
        </div>
    `;

    // Set project details
    modalDetails.innerHTML = `
        <h3>Project Details</h3>
        <ul>
            <li><strong>Duration:</strong> ${project.details.duration}</li>
            <li><strong>Time Commitment:</strong> ${project.details.commitment}</li>
            <li><strong>Compensation:</strong> ${project.details.compensation}</li>
            <li><strong>Requirements:</strong> ${project.details.requirements}</li>
        </ul>
    `;

    // Show modal
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Generate project cards when page loads
    generateProjectCards();

    // Close button functionality
    const closeBtn = document.querySelector('.close-btn');
    closeBtn.onclick = closeModal;

    // Click outside modal to close
    window.onclick = function(event) {
        const modal = document.getElementById('projectModal');
        if (event.target === modal) {
            closeModal();
        }
    };

    // Close modal on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
});

// ========================================
// SMOOTH SCROLL (already handled by CSS)
// ========================================
// The smooth scrolling is handled by CSS: scroll-behavior: smooth
// This is applied in the html selector in styles.css
