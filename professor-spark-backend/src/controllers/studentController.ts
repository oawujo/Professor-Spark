import { Request, Response } from 'express';

export const getStudentProfile = async (req: Request, res: Response) => {
  res.json({ message: 'Student profile' });
};
