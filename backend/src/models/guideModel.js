import { pool } from '../config/db.js';

const INITIAL_GUIDES = [
  {
    title: 'Understanding Dog Food Labels',
    category: 'Nutrition',
    summary:
      'Learn how to read ingredient lists, crude protein percentages, and avoid misleading fillers in commercial pet kibble.',
    content:
      'Look for named animal proteins as the first ingredient, verify AAFCO nutritional adequacy statements, and check guaranteed analysis percentages on a dry-matter basis when comparing wet and dry foods.',
    readTime: '5 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Basic Dog Grooming at Home',
    category: 'Grooming',
    summary:
      'Simple grooming practices for maintaining coat cleanliness, ear hygiene, and safe nail trimming between clinic visits.',
    content:
      'Brush your dog 2–3 times weekly to prevent matting, use veterinary ear cleanser after baths, and trim nails gradually while avoiding the quick.',
    readTime: '4 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Core Vaccines Explained',
    category: 'Vaccination',
    summary:
      'Why core vaccinations are essential, immunization timelines for puppies and kittens, and annual booster standards.',
    content:
      'Core vaccines protect against life-threatening diseases like rabies, distemper, parvovirus, and panleukopenia. Keep booster dates logged so immunity never lapses.',
    readTime: '6 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=700&q=80',
  },
  {
    title: 'Toxic Foods Checklist',
    category: 'General Care',
    summary:
      'A practical household reference of foods to keep away from dogs and cats, including grapes, onions, chocolate, and xylitol.',
    content:
      'Grapes, raisins, onions, garlic, chocolate, macadamia nuts, and artificial sweeteners like xylitol can cause acute toxicity. Contact an emergency vet immediately if ingested.',
    readTime: '3 min read',
    imageUrl:
      'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=700&q=80',
  },
];

export const createCareGuidesTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS care_guides (
      id SERIAL PRIMARY KEY,
      author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      title VARCHAR(180) NOT NULL,
      category VARCHAR(60) NOT NULL DEFAULT 'General Care',
      summary TEXT NOT NULL,
      content TEXT DEFAULT '',
      read_time VARCHAR(40) DEFAULT '4 min read',
      image_url TEXT DEFAULT '',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);

  const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM care_guides');
  if (rows[0].count === 0) {
    for (const g of INITIAL_GUIDES) {
      await pool.query(
        `INSERT INTO care_guides (title, category, summary, content, read_time, image_url)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [g.title, g.category, g.summary, g.content, g.readTime, g.imageUrl]
      );
    }
  }
};

export const findAllCareGuides = async () => {
  const { rows } = await pool.query(
    `SELECT g.*, u.name AS author_name
     FROM care_guides g
     LEFT JOIN users u ON g.author_id = u.id
     ORDER BY g.created_at DESC`
  );
  return rows;
};

export const findCareGuideById = async (id) => {
  const { rows } = await pool.query(
    `SELECT g.*, u.name AS author_name
     FROM care_guides g
     LEFT JOIN users u ON g.author_id = u.id
     WHERE g.id = $1`,
    [id]
  );
  return rows[0] || null;
};

export const insertCareGuide = async ({
  authorId,
  title,
  category = 'General Care',
  summary,
  content = '',
  readTime = '4 min read',
  imageUrl = '',
}) => {
  const { rows } = await pool.query(
    `INSERT INTO care_guides (author_id, title, category, summary, content, read_time, image_url)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [authorId, title, category, summary, content, readTime, imageUrl]
  );
  return rows[0];
};

export const updateCareGuideById = async (
  id,
  { title, category, summary, content, readTime, imageUrl }
) => {
  const { rows } = await pool.query(
    `UPDATE care_guides
     SET title = $1,
         category = $2,
         summary = $3,
         content = $4,
         read_time = $5,
         image_url = $6,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $7
     RETURNING *`,
    [title, category, summary, content, readTime, imageUrl, id]
  );
  return rows[0] || null;
};

export const deleteCareGuideById = async (id) => {
  const { rows } = await pool.query(
    `DELETE FROM care_guides WHERE id = $1 RETURNING id`,
    [id]
  );
  return rows[0] || null;
};
