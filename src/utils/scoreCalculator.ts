export const calculateScore = (
  speed: number,
  stamina: number,
  accuracy: number,
) => {
  return Math.round(speed * 0.35 + stamina * 0.3 + accuracy * 0.35);
};
