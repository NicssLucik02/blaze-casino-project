export const getOriginalCaseName = (displayName: string): string => {
  const mapping: Record<string, string> = {
    'Operation Wildfire Case': 'Animal Case',
    'Prisma Case': 'Space Case',
    'Chroma Case': 'Food Case',
    'Operation Riptide Case': 'Sports Case',
  };
  return mapping[displayName] || displayName;
};
