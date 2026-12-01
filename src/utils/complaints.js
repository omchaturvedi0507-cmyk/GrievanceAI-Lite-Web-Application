const COMPLAINTS_KEY = 'grievanceai_complaints_v1';
const SESSION_KEY = 'grievanceai_session_v1';

export const CATEGORIES = [
  'Road & Infrastructure',
  'Water Supply',
  'Electricity & Streetlights',
  'Sanitation & Waste',
  'Public Safety',
  'Other',
];

export const STATUSES = ['Pending', 'In Progress', 'Resolved'];

export const DEMO_ACCOUNTS = {
  user: {
    role: 'user',
    name: 'Alex Citizen',
    email: 'user@grievanceai.demo',
  },
  admin: {
    role: 'admin',
    name: 'Municipal Admin',
    email: 'admin@grievanceai.demo',
  },
};

export const INITIAL_COMPLAINTS = [
  {
    id: 'GRV-1001',
    name: 'Priya Nair',
    title: 'Broken streetlight on Oak Avenue',
    category: 'Electricity & Streetlights',
    location: 'Oak Avenue, Ward 3',
    description:
      'Streetlight near Oak Avenue bus stop has been out for four nights, making the pedestrian crossing unsafe.',
    status: 'Pending',
    createdAt: '2026-11-28T09:15:00.000Z',
    similarToId: null,
  },
  {
    id: 'GRV-1002',
    name: 'David Chen',
    title: 'Streetlight outage near Oak Avenue Park',
    category: 'Electricity & Streetlights',
    location: 'Oak Avenue, Ward 3',
    description:
      'Dark stretch along Oak Avenue Park entrance because two streetlight poles are not working.',
    status: 'In Progress',
    createdAt: '2026-11-29T14:40:00.000Z',
    similarToId: 'GRV-1001',
  },
  {
    id: 'GRV-1003',
    name: 'Rahul Verma',
    title: 'Deep pothole near Central Market',
    category: 'Road & Infrastructure',
    location: 'Central Market Road',
    description:
      'Large pothole outside Central Market gate is causing traffic slowdowns and damaging two-wheelers.',
    status: 'Pending',
    createdAt: '2026-11-30T08:20:00.000Z',
    similarToId: null,
  },
  {
    id: 'GRV-1004',
    name: 'Elena Gomez',
    title: 'Irregular water supply in Sector 4',
    category: 'Water Supply',
    location: 'Sector 4, Block B',
    description:
      'Morning tap water pressure has been very low for three consecutive days in Sector 4.',
    status: 'Resolved',
    createdAt: '2026-11-27T07:10:00.000Z',
    similarToId: null,
  },
  {
    id: 'GRV-1005',
    name: 'Samira Khan',
    title: 'Overflowing garbage bin at Market Square',
    category: 'Sanitation & Waste',
    location: 'Central Market Road',
    description:
      'Public waste bin near Central Market Road has not been cleared since Monday and smells bad.',
    status: 'Pending',
    createdAt: '2026-11-30T16:05:00.000Z',
    similarToId: null,
  },
];

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'near', 'from', 'this', 'that', 'there', 'their',
  'has', 'have', 'had', 'been', 'are', 'was', 'were', 'not', 'very', 'since',
  'into', 'onto', 'over', 'under', 'also', 'our', 'your', 'out', 'all', 'but',
  'can', 'will', 'just', 'more', 'some', 'days', 'day', 'night', 'nights',
  'issue', 'problem', 'complaint', 'please', 'area', 'making', 'causing',
  'working', 'public', 'road', 'street',
]);

export function extractKeywords(text) {
  if (!text) return [];
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
  return [...new Set(words)];
}

export function findSimilarComplaints(
  { title = '', description = '', category = '', location = '' },
  complaints
) {
  const coreKeywords = extractKeywords(`${title} ${description}`);
  const locKeywords = extractKeywords(location);

  if (coreKeywords.length === 0) return [];

  const matches = [];
  for (const item of complaints) {
    const itemCore = new Set(extractKeywords(`${item.title} ${item.description}`));
    const itemLoc = new Set(extractKeywords(item.location));

    const matchedCore = coreKeywords.filter((k) => itemCore.has(k));
    const matchedLoc = locKeywords.filter((k) => itemLoc.has(k));
    const sameCategory = Boolean(category && item.category === category);

    const isMatch =
      matchedCore.length >= 2 ||
      (matchedCore.length >= 1 && sameCategory && matchedLoc.length >= 1);

    if (isMatch) {
      const matchedKeywords = [...new Set([...matchedCore, ...matchedLoc])];
      matches.push({
        complaint: item,
        matchedKeywords,
        score: matchedCore.length * 2 + matchedLoc.length + (sameCategory ? 1 : 0),
      });
    }
  }

  return matches.sort((a, b) => b.score - a.score);
}

export function loadComplaints() {
  try {
    const raw = localStorage.getItem(COMPLAINTS_KEY);
    if (raw === null) {
      localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(INITIAL_COMPLAINTS));
      return INITIAL_COMPLAINTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_COMPLAINTS;
  } catch {
    return INITIAL_COMPLAINTS;
  }
}

export function saveComplaints(complaints) {
  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
}

export function resetComplaints() {
  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(INITIAL_COMPLAINTS));
  return INITIAL_COMPLAINTS;
}

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function getCategorySummary(complaints) {
  const map = new Map();
  for (const c of complaints) {
    const entry = map.get(c.category) || {
      category: c.category,
      total: 0,
      pending: 0,
      inProgress: 0,
      resolved: 0,
      repeated: 0,
    };
    entry.total += 1;
    if (c.status === 'Pending') entry.pending += 1;
    if (c.status === 'In Progress') entry.inProgress += 1;
    if (c.status === 'Resolved') entry.resolved += 1;
    if (c.similarToId) entry.repeated += 1;
    map.set(c.category, entry);
  }

  return [...map.values()].sort((a, b) => b.total - a.total);
}

export function formatDate(isoString) {
  try {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}
