export const awardXP = async (userId: string, amount: number) => {
  return { userId, xp: amount };
};
