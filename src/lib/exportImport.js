export const exportData = (days, reviews, achievements) => {
  const data = { version: 1, exportedAt: new Date().toISOString(), days, reviews, achievements };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `input-stack-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const parseImport = (jsonStr) => {
  const data = JSON.parse(jsonStr);
  if (!data.days) throw new Error('Invalid file format');
  return data;
};
