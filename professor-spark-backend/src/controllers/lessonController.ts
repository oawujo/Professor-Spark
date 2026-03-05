import { Request, Response } from 'express';

export const getLessons = async (req: Request, res: Response) => {
  res.json({ message: 'Lessons list' });
};
