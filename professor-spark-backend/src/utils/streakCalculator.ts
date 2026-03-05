export const calculateStreak = (lastActivity: Date): number => {
  const now = new Date();
  const diff = now.getTime() - lastActivity.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  return days <= 1 ? 1 : 0;
};
