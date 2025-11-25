import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  const client1 = await prisma.client.create({
    data: {
      email: 'openai@example.com',
      password: hashedPassword,
      companyName: 'OpenAI Labs',
      description: 'Leading AI research company focused on developing safe and beneficial AGI',
    },
  });

  const client2 = await prisma.client.create({
    data: {
      email: 'anthropic@example.com',
      password: hashedPassword,
      companyName: 'Anthropic',
      description: 'AI safety company building reliable, interpretable, and steerable AI systems',
    },
  });

  const client3 = await prisma.client.create({
    data: {
      email: 'deepmind@example.com',
      password: hashedPassword,
      companyName: 'DeepMind',
      description: 'AI research lab solving intelligence to advance science and benefit humanity',
    },
  });

  await prisma.project.createMany({
    data: [
      {
        clientId: client1.id,
        title: 'Medical AI Response Evaluation',
        description: `We're building an AI assistant for medical diagnosis and need experienced doctors and medical professionals to evaluate our model's responses.

Tasks include:
- Reviewing AI-generated medical advice
- Rating accuracy and safety of responses
- Identifying potential risks or misinformation
- Providing expert corrections and improvements

This is a critical project to ensure patient safety and medical accuracy in our AI system.`,
        requirements: `- MD or equivalent medical degree required
- 5+ years of clinical experience
- Strong attention to detail
- Experience with medical AI systems is a plus
- Ability to work 10-15 hours per week`,
        expertise: ['Medicine', 'Research'],
        duration: '3 months',
        budget: '$8,000 - $12,000',
        status: 'OPEN',
      },
      {
        clientId: client1.id,
        title: 'Legal Document Review for AI Training',
        description: `Help us train our legal AI by reviewing and annotating legal documents, contracts, and case law. We need experienced lawyers to ensure our AI understands legal nuances correctly.

Responsibilities:
- Review AI-generated legal analyses
- Annotate legal documents with key insights
- Create high-quality training examples
- Validate AI reasoning in legal contexts`,
        requirements: `- JD and active bar membership required
- 3+ years practicing law (any specialty)
- Strong analytical and writing skills
- Familiarity with contract law preferred
- 15-20 hours per week commitment`,
        expertise: ['Law'],
        duration: '6 months',
        budget: '$15,000 - $20,000',
        status: 'OPEN',
      },
      {
        clientId: client2.id,
        title: 'Financial Analysis Model Evaluation',
        description: `We're developing an AI system for financial analysis and investment research. We need experienced finance professionals to evaluate model outputs and create training data.

You will:
- Evaluate AI-generated financial analyses
- Review investment recommendations
- Assess risk analysis quality
- Create examples of high-quality financial reasoning`,
        requirements: `- CFA, MBA, or equivalent required
- 5+ years in investment banking or financial analysis
- Strong quantitative skills
- Experience with financial modeling
- 10-15 hours per week`,
        expertise: ['Investment Banking', 'Business Analysis'],
        duration: '4 months',
        budget: '$10,000 - $15,000',
        status: 'OPEN',
      },
      {
        clientId: client2.id,
        title: 'Software Engineering Code Review',
        description: `Help improve our code generation AI by reviewing AI-generated code for quality, security, and best practices.

Tasks:
- Review AI-generated code in multiple languages
- Identify bugs, security vulnerabilities, and code smells
- Rank multiple code solutions by quality
- Write exemplary code examples for training`,
        requirements: `- 5+ years of professional software engineering experience
- Proficiency in Python, JavaScript, and at least one other language
- Strong understanding of algorithms and data structures
- Security and testing expertise preferred
- 15-20 hours per week`,
        expertise: ['Software Engineering', 'Data Science'],
        duration: '6 months',
        budget: '$12,000 - $18,000',
        status: 'OPEN',
      },
      {
        clientId: client3.id,
        title: 'ML Research Paper Analysis',
        description: `We need PhD-level researchers to help our AI understand and analyze machine learning research papers.

Responsibilities:
- Summarize and explain complex ML papers
- Evaluate AI-generated paper summaries
- Create high-quality Q&A pairs about research
- Identify key insights and contributions`,
        requirements: `- PhD in Computer Science, Machine Learning, or related field
- Strong publication record in ML/AI
- Deep understanding of modern ML techniques
- Excellent technical writing skills
- 10-15 hours per week`,
        expertise: ['Research', 'Machine Learning', 'Data Science'],
        duration: '4 months',
        budget: '$10,000 - $14,000',
        status: 'OPEN',
      },
      {
        clientId: client3.id,
        title: 'Product Design Evaluation',
        description: `Help train our AI to understand good product design by evaluating UI/UX designs and providing expert feedback.

You will:
- Review AI-generated design critiques
- Evaluate product design decisions
- Create examples of good design thinking
- Assess user experience considerations`,
        requirements: `- 5+ years of product design experience
- Portfolio of shipped products required
- Strong UX research background
- Experience with design systems
- 10-12 hours per week`,
        expertise: ['Design', 'Product Management'],
        duration: '3 months',
        budget: '$8,000 - $11,000',
        status: 'OPEN',
      },
    ],
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
