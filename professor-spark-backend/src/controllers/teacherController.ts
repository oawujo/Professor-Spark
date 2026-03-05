import { Request, Response } from 'express';

export const getTeacherDashboard = async (req: Request, res: Response) => {
  res.json({ message: 'Teacher dashboard' });
};
