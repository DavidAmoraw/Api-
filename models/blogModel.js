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

// 🔹 Get blog post by ID
export const getBlogById = async (id) => {
  const [rows] = await db.query("SELECT * FROM blog_posts WHERE id = ?", [id]);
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

// 🔹 Update blog post
export const updateBlog = async (id, data) => {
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
    `UPDATE blog_posts 
     SET title=?, excerpt=?, content=?, date=?, read_time=?, image=?, slug=?, type=?, category=?, tags=?, author_name=?, author_avatar=?, author_title=? 
     WHERE id=?`,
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
      id,
    ]
  );

  return result;
};

// 🔹 Delete blog post
export const deleteBlog = async (id) => {
  const [result] = await db.query("DELETE FROM blog_posts WHERE id = ?", [id]);
  return result;
};
