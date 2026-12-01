export const inCategory = (project, category) => {
  if (category === 'all') return true;
  const cats = Array.isArray(project.category) ? project.category : [project.category];
  return cats.includes(category);
};

export const yearRange = (date = '') => {
  const years = date.match(/\d{4}/g) || [];
  const present = /present/i.test(date);
  if (!years.length) return date;
  const start = years[0];
  const end = present ? 'Now' : years[years.length - 1];
  return start === end ? start : `${start}–${end}`;
};

export const hostname = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch (e) {
    return null;
  }
};
