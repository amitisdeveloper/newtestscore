import { Request, Response } from 'express';
import { examService } from '../services/exam.service.js';
import { auditService } from '../services/audit.service.js';
import { AuthRequest } from '../middleware/auth.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { cacheDeletePattern } from '../redis/cacheWrap.js';

export class ExamController {
  async list(req: Request, res: Response) {
    const { page = 1, limit = 10, sort, search, ...filters } = req.query;

    const where: any = {
      isDeleted: false,
    };

    if (search) {
      try {
        const searchFilters = typeof search === 'string' ? JSON.parse(search) : search;
        Object.keys(searchFilters).forEach(key => {
          if (searchFilters[key]) {
            where[key] = {
              contains: searchFilters[key],
              mode: 'insensitive'
            };
          }
        });
      } catch (e) {
        where.title = {
          contains: search as string,
          mode: 'insensitive'
        };
      }
    }

    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        where[key] = filters[key];
      }
    });

    const orderBy = sort ? { [sort as string]: 'asc' } : { createdAt: 'desc' };

    const [data, total] = await Promise.all([
      examService.list(where, orderBy, parseInt(page as string), parseInt(limit as string)),
      examService.count(where)
    ]);

    const sanitizedData = data.map(item => {
      const { deletedBy, ...rest } = item;
      return rest;
    });

    res.json({
      data: sanitizedData,
      total,
      page: parseInt(page as string),
      limit: parseInt(limit as string)
    });
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const data = await examService.getById(id);

    if (!data) {
      throw new AppError(404, 'Exam not found');
    }

    const { deletedBy, ...sanitized } = data;

    res.json(sanitized);
  }

  async create(req: AuthRequest, res: Response) {
    const data = await examService.create(req.body, req.user!.userId);

    await auditService.logAction({
      userId: req.user!.userId,
      action: 'EXAM_CREATE',
      entity: 'EXAM',
      entityId: data.id,
      newValues: data,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    await cacheDeletePattern('cache:exam:*');

    const { deletedBy, ...sanitized } = data;

    res.status(201).json(sanitized);
  }

  async update(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const oldData = await examService.getById(id);

    if (!oldData) {
      throw new AppError(404, 'Exam not found');
    }

    const data = await examService.update(id, req.body, req.user!.userId);

    await auditService.logAction({
      userId: req.user!.userId,
      action: 'EXAM_UPDATE',
      entity: 'EXAM',
      entityId: id,
      oldValues: oldData,
      newValues: data,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    await cacheDeletePattern('cache:exam:*');

    const { deletedBy, ...sanitized } = data;

    res.json(sanitized);
  }

  async softDelete(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const oldData = await examService.getById(id);

    if (!oldData) {
      throw new AppError(404, 'Exam not found');
    }

    await examService.softDelete(id, req.user!.userId);

    await auditService.logAction({
      userId: req.user!.userId,
      action: 'EXAM_DELETE',
      entity: 'EXAM',
      entityId: id,
      oldValues: oldData,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    await cacheDeletePattern('cache:exam:*');

    res.json({ message: 'Exam deleted successfully' });
  }
}