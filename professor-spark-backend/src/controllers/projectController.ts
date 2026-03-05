import { Request, Response } from 'express';

export const getProjects = async (req: Request, res: Response) => {
  res.json({ message: 'Projects list' });
};
