import db from "../config/db.js";

// 🔹 Get all blog posts
export const getAllBlogs = async () => {
  const [rows] = await db.query("SELECT * FROM blog_posts ORDER BY id DESC");
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    date: row.date,
    readTime: row.read_time,
    image: row.image,
    slug: row.slug,
    type: row.type,
    category: row.category,
    tags: JSON.parse(row.tags || "[]"),
    author: {
      name: row.author_name,
      avatar: row.author_avatar,
      title: row.author_title,
    },
  }));
};

// 🔹 Get blog post by slug
export const getBlogBySlug = async (slug) => {
  const [rows] = await db.query("SELECT * FROM blog_posts WHERE slug = ?", [slug]);
  const row = rows[0];
  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    date: row.date,
    readTime: row.read_time,
    image: row.image,
    slug: row.slug,
    type: row.type,
    category: row.category,
    tags: JSON.parse(row.tags || "[]"),
    author: {
      name: row.author_name,
      avatar: row.author_avatar,
      title: row.author_title,
    },
  };
};

// 🔹 Create new blog post
export const createBlog = async (data) => {
  const {
    title,
    excerpt,
    content,
    date,
    readTime,
    image,
    slug,
    type,
    category,
    tags,
    author,
  } = data;

  const [result] = await db.query(
    `INSERT INTO blog_posts 
    (title, excerpt, content, date, read_time, image, slug, type, category, tags, author_name, author_avatar, author_title)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      title,
      excerpt,
      content,
      date,
      readTime,
      image,
      slug,
      type,
      category,
      JSON.stringify(tags),
      author.name,
      author.avatar,
      author.title,
    ]
  );

  return { id: result.insertId, ...data };
};
