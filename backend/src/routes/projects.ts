import { Router } from 'express';
import prisma from '../lib/prisma';
import { authenticateToken, AuthRequest } from '../lib/auth';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const { expertise, status = 'OPEN' } = req.query;

    const where: any = {
      status: status as string,
    };

    if (expertise && typeof expertise === 'string') {
      where.expertise = {
        contains: expertise,
      };
    }

    const projects = await prisma.project.findMany({
      where,
      include: {
        client: {
          select: {
            companyName: true,
          },
        },
        _count: {
          select: {
            applications: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const projectsWithArrays = projects.map(p => ({
      ...p,
      expertise: p.expertise.split(','),
    }));

    res.json(projectsWithArrays);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        client: {
          select: {
            companyName: true,
            description: true,
          },
        },
        _count: {
          select: {
            applications: true,
          },
        },
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const projectWithArray = {
      ...project,
      expertise: project.expertise.split(','),
    };

    res.json(projectWithArray);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id/check-application', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const expertId = req.userId;

    const application = await prisma.application.findUnique({
      where: {
        projectId_expertId: {
          projectId: id,
          expertId: expertId!,
        },
      },
    });

    res.json({ hasApplied: !!application, application });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
