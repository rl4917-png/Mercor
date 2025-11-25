// ========================================
// SAMPLE PROJECT DATA
// All project information is hard-coded here
// ========================================

const projects = [
    {
        icon: '🏥',
        title: 'Medical AI Review',
        description: 'We are building an AI diagnostic assistant that needs to understand complex medical cases. We need experienced physicians and medical researchers to help fine-tune our models with real-world clinical knowledge and validation.',
        skills: ['Medicine', 'Healthcare', 'Clinical Research', 'Diagnostics'],
        details: [
            'Review and annotate medical case studies',
            'Validate AI-generated diagnostic suggestions',
            'Provide expert feedback on medical terminology',
            'Estimated 20-30 hours per week',
            'Competitive compensation: $100-150/hour'
        ]
    },
    {
        icon: '⚖️',
        title: 'Legal Contract QA',
        description: 'Our AI needs to understand and analyze complex legal contracts. We\'re seeking experienced lawyers and legal professionals to train our model on contract review, clause identification, and risk assessment.',
        skills: ['Legal', 'Compliance', 'Contract Law', 'Risk Analysis'],
        details: [
            'Review AI analysis of legal documents',
            'Annotate contract clauses and terms',
            'Validate legal reasoning and interpretations',
            'Flexible schedule, project-based',
            'Compensation: $120-180/hour'
        ]
    },
    {
        icon: '💰',
        title: 'Financial Analysis Assistant',
        description: 'Building an AI financial analyst that can interpret market data, financial statements, and economic indicators. Seeking CPAs, financial analysts, and economists to provide domain expertise.',
        skills: ['Finance', 'Analytics', 'Economics', 'Accounting'],
        details: [
            'Review financial report analyses',
            'Validate investment recommendations',
            'Provide feedback on financial modeling',
            'Part-time commitment available',
            'Compensation: $90-140/hour'
        ]
    },
    {
        icon: '🔬',
        title: 'Scientific Research Assistant',
        description: 'Developing an AI to help researchers understand and summarize scientific literature across multiple disciplines. Looking for PhD researchers and scientists to guide model training.',
        skills: ['Research', 'Academic', 'Scientific Writing', 'Peer Review'],
        details: [
            'Evaluate AI summaries of research papers',
            'Validate scientific accuracy and methodology',
            'Provide domain-specific feedback',
            'Remote work, flexible hours',
            'Compensation: $80-120/hour'
        ]
    },
    {
        icon: '🏭',
        title: 'Manufacturing Quality Control',
        description: 'Training an AI system for automated quality inspection in manufacturing. We need industrial engineers and quality control experts to teach our AI to identify defects and maintain standards.',
        skills: ['Manufacturing', 'Quality Control', 'Engineering', 'Six Sigma'],
        details: [
            'Review automated inspection results',
            'Define quality standards and criteria',
            'Train AI on defect identification',
            'On-site or remote options available',
            'Compensation: $85-130/hour'
        ]
    },
    {
        icon: '🎓',
        title: 'Educational Content Generation',
        description: 'Creating AI tutors that can explain complex subjects in accessible ways. Seeking experienced educators and instructional designers to help develop pedagogically sound AI responses.',
        skills: ['Education', 'Teaching', 'Curriculum Design', 'Pedagogy'],
        details: [
            'Review AI-generated lesson plans',
            'Validate educational content accuracy',
            'Provide pedagogical best practices',
            'Flexible part-time schedule',
            'Compensation: $70-110/hour'
        ]
    },
    {
        icon: '🌾',
        title: 'Agricultural Advisory AI',
        description: 'Building an AI agricultural advisor for farmers. We need agronomists, agricultural scientists, and experienced farmers to provide expertise on crop management, soil health, and sustainable practices.',
        skills: ['Agriculture', 'Sustainability', 'Agronomy', 'Crop Science'],
        details: [
            'Review farming recommendations',
            'Validate crop management strategies',
            'Provide regional agricultural expertise',
            'Seasonal project-based work',
            'Compensation: $75-115/hour'
        ]
    },
    {
        icon: '🏗️',
        title: 'Architecture Planning Assistant',
        description: 'Developing an AI to assist with architectural design and planning. Looking for licensed architects and urban planners to guide the AI on building codes, design principles, and spatial planning.',
        skills: ['Architecture', 'Design', 'Urban Planning', 'Building Codes'],
        details: [
            'Review AI-generated design suggestions',
            'Validate compliance with building codes',
            'Provide architectural best practices',
            'Project-based engagement',
            'Compensation: $95-145/hour'
        ]
    }
];

// ========================================
// MODAL FUNCTIONS
// Open and close project detail modal
// ========================================

function openProjectModal(projectIndex) {
    const project = projects[projectIndex];
    const modal = document.getElementById('projectModal');

    // Populate modal with project data
    document.getElementById('modalIcon').textContent = project.icon;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;

    // Add skills
    const skillsContainer = document.getElementById('modalSkills');
    skillsContainer.innerHTML = '';
    project.skills.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'tag';
        skillTag.textContent = skill;
        skillsContainer.appendChild(skillTag);
    });

    // Add details
    const detailsList = document.getElementById('modalDetails');
    detailsList.innerHTML = '';
    project.details.forEach(detail => {
        const detailItem = document.createElement('li');
        detailItem.textContent = detail;
        detailsList.appendChild(detailItem);
    });

    // Show the modal
    modal.style.display = 'block';

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';

    // Re-enable body scroll
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target === modal) {
        closeProjectModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProjectModal();
    }
});
