import { Request, Response } from 'express';

export const getClasses = async (req: Request, res: Response) => {
  res.json({ message: 'Classes list' });
};
