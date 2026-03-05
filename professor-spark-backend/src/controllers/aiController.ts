import { Request, Response } from 'express';

export const generateContent = async (req: Request, res: Response) => {
  res.json({ message: 'AI content generation' });
};
