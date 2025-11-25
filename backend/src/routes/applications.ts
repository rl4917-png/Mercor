import { Router } from 'express';
import { z } from 'zod';
import prisma from '../lib/prisma';
import { authenticateToken, requireExpert, AuthRequest } from '../lib/auth';

const router = Router();

const createApplicationSchema = z.object({
  projectId: z.string(),
  coverLetter: z.string().min(50),
});

router.post('/', authenticateToken, requireExpert, async (req: AuthRequest, res) => {
  try {
    const data = createApplicationSchema.parse(req.body);
    const expertId = req.userId!;

    const project = await prisma.project.findUnique({
      where: { id: data.projectId },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (project.status !== 'OPEN') {
      return res.status(400).json({ error: 'Project is not accepting applications' });
    }

    const existingApplication = await prisma.application.findUnique({
      where: {
        projectId_expertId: {
          projectId: data.projectId,
          expertId,
        },
      },
    });

    if (existingApplication) {
      return res.status(400).json({ error: 'You have already applied to this project' });
    }

    const application = await prisma.application.create({
      data: {
        projectId: data.projectId,
        expertId,
        coverLetter: data.coverLetter,
      },
      include: {
        project: {
          include: {
            client: {
              select: {
                companyName: true,
              },
            },
          },
        },
      },
    });

    res.json(application);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/my-applications', authenticateToken, requireExpert, async (req: AuthRequest, res) => {
  try {
    const expertId = req.userId!;

    const applications = await prisma.application.findMany({
      where: { expertId },
      include: {
        project: {
          include: {
            client: {
              select: {
                companyName: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
