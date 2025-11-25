import { Router } from 'express';
import { z } from 'zod';
import prisma from '../lib/prisma';
import { hashPassword, comparePassword, generateToken } from '../lib/auth';

const router = Router();

const expertSignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(1),
  title: z.string().optional(),
  expertise: z.array(z.string()),
  bio: z.string().optional(),
  yearsOfExperience: z.number().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

router.post('/expert/signup', async (req, res) => {
  try {
    const data = expertSignupSchema.parse(req.body);

    const existingExpert = await prisma.expert.findUnique({
      where: { email: data.email },
    });

    if (existingExpert) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await hashPassword(data.password);

    const expert = await prisma.expert.create({
      data: {
        ...data,
        expertise: data.expertise.join(','),
        password: hashedPassword,
      },
    });

    const token = generateToken(expert.id, 'expert');

    res.json({
      token,
      expert: {
        id: expert.id,
        email: expert.email,
        name: expert.name,
        title: expert.title,
        expertise: expert.expertise.split(','),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/expert/login', async (req, res) => {
  try {
    const data = loginSchema.parse(req.body);

    const expert = await prisma.expert.findUnique({
      where: { email: data.email },
    });

    if (!expert) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await comparePassword(data.password, expert.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(expert.id, 'expert');

    res.json({
      token,
      expert: {
        id: expert.id,
        email: expert.email,
        name: expert.name,
        title: expert.title,
        expertise: expert.expertise.split(','),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
