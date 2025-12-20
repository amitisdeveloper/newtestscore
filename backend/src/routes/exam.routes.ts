import { Router } from 'express';
import { ExamController } from '../controllers/exam.controller.js';
import { examService } from '../services/exam.service.js';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { cacheMiddleware } from '../middleware/cacheMiddleware.js';
import { cacheWrap } from '../redis/cacheWrap.js';

const router = Router();
const controller = new ExamController();

// router.get('/', cacheMiddleware('exam'), asyncHandler(controller.list.bind(controller)));
router.get('/', asyncHandler(controller.list.bind(controller)));
router.get('/:id', asyncHandler(async (req: any, res: any) => {
  const { id } = req.params;
  // const data = await cacheWrap(`exam:${id}`, 300, () => examService.getById(id));
  const data = await examService.getById(id);

  if (!data) {
    res.status(404).json({ message: 'Exam not found' });
    return;
  }

  // Remove sensitive fields
  const { deletedBy, ...sanitized } = data;
  res.json(sanitized);
}));
router.post('/', authMiddleware, roleMiddleware('ADMIN', 'SUPER_ADMIN', 'TEACHER'), asyncHandler(controller.create.bind(controller)));
router.put('/:id', authMiddleware, roleMiddleware('ADMIN', 'SUPER_ADMIN', 'TEACHER'), asyncHandler(controller.update.bind(controller)));
router.delete('/:id', authMiddleware, roleMiddleware('ADMIN', 'SUPER_ADMIN', 'TEACHER'), asyncHandler(controller.softDelete.bind(controller)));

export default router;