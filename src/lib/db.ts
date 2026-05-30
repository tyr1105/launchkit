// Database client singleton
// For production: replace with your preferred database
// This module provides a simple interface that works at build time

// In production, you would use Prisma/Drizzle/etc.
// For the boilerplate demo, we provide a simple in-memory store

interface UserRecord {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  plan: string;
  createdAt: Date;
}

interface PostRecord {
  id: string;
  title: string;
  content: string | null;
  published: boolean;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Simple in-memory store for demo
const users: UserRecord[] = [];
const posts: PostRecord[] = [];

export const db = {
  user: {
    findUnique: async (args: { where: { email?: string; id?: string } }) => {
      if (args.where.email) {
        return users.find(u => u.email === args.where.email) || null;
      }
      if (args.where.id) {
        return users.find(u => u.id === args.where.id) || null;
      }
      return null;
    },
    create: async (args: { data: UserRecord }) => {
      users.push(args.data);
      return args.data;
    },
    update: async (args: { where: { id: string }; data: Partial<UserRecord> }) => {
      const idx = users.findIndex(u => u.id === args.where.id);
      if (idx >= 0) {
        Object.assign(users[idx], args.data);
        return users[idx];
      }
      return null;
    },
  },
  post: {
    count: async () => posts.length,
    findMany: async () => posts,
    create: async (args: { data: PostRecord }) => {
      posts.push(args.data);
      return args.data;
    },
  },
};

export default db;
