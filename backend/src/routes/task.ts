import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';

const router = Router();

/**
 * GET /todos
 * Query params: completed=true|false, color=string
 */
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { completed, color } = req.query;

    const where: any = {};
    if (typeof completed === 'string') where.completed = completed === 'true';
    if (typeof color === 'string' && color.trim()) where.color = color;

    const todos = await prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });

    res.json(todos);
  } catch (e) { next(e); }
});

/**
 * GET /todos/summary
 * Returns counts: total, completed, pending, byColor[]
 */
router.get('/summary', async (_req, res, next) => {
  try {
    const [total, completed, groups] = await Promise.all([
      prisma.task.count(),
      prisma.task.count({ where: { completed: true } }),
      prisma.task.groupBy({ by: ['color'], _count: { color: true } })
    ]);

    res.json({
      total,
      completed,
      pending: total - completed,
      byColor: groups.map(g => ({ color: g.color, count: g._count.color }))
    });
  } catch (e) { next(e); }
});

/**
 * GET /todos/:id
 */
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const todo = await prisma.task.findUniqueOrThrow({ where: { id } });
    res.json(todo);
  } catch (e) { next(e); }
});

/**
 * POST /todos
 * Body: { title, description?, color? }
 */
router.post('/', async (req, res, next) => {
  try {
    const data = req.body;
    const todo = await prisma.task.create({ data });
    res.status(201).json(todo);
  } catch (e) { next(e); }
});

/**
 * PATCH /todos/:id
 * Body: any subset of { title, description, color, completed }
 */
router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const todo = await prisma.task.update({ where: { id }, data });
    res.json(todo);
  } catch (e) { next(e); }
});

/**
 * DELETE /todos/:id
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await prisma.task.delete({ where: { id } });
    res.status(204).send();
  } catch (e) { next(e); }
});

export default router;
