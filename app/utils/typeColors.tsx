export const getTypeColor = (title: string) => {
  const map: Record<string, string> = {
    Екологія: 'bg-green-100 text-green-700',
    'Транспорт і дороги': 'bg-blue-100 text-blue-700',
    'Бюджет і фінанси': 'bg-yellow-100 text-yellow-700',
    'Земля і нерухомість': 'bg-purple-100 text-purple-700',
  };

  return map[title] || 'bg-gray-100 text-gray-700';
};
