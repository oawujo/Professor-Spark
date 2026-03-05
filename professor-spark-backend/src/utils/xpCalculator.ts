export const calculateXP = (difficulty: string, performance: number): number => {
  const baseXP = { beginner: 10, intermediate: 20, advanced: 30 };
  return (baseXP[difficulty as keyof typeof baseXP] || 10) * performance;
};
