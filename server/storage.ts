import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { movies, comments, websiteSettings, type Movie, type Comment, type WebsiteSettings, type InsertMovie, type InsertComment, type InsertWebsiteSettings } from "@shared/schema";
import { eq, desc, asc, like, or } from "drizzle-orm";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required");
}

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql);

export interface IStorage {
  // Movies
  getMovies(): Promise<Movie[]>;
  getMovieById(id: string): Promise<Movie | undefined>;
  createMovie(movie: InsertMovie): Promise<Movie>;
  updateMovie(id: string, movie: Partial<InsertMovie>): Promise<Movie | undefined>;
  deleteMovie(id: string): Promise<void>;
  searchMovies(query: string): Promise<Movie[]>;
  
  // Comments
  getComments(): Promise<Comment[]>;
  getCommentsByMovieId(movieId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;
  deleteComment(id: string): Promise<void>;
  
  // Settings
  getSettings(): Promise<WebsiteSettings | undefined>;
  updateSettings(settings: Partial<InsertWebsiteSettings>): Promise<WebsiteSettings | undefined>;
}

export class DrizzleStorage implements IStorage {
  // Movies
  async getMovies(): Promise<Movie[]> {
    return await db.select().from(movies).orderBy(desc(movies.createdAt));
  }
  
  async getMovieById(id: string): Promise<Movie | undefined> {
    const result = await db.select().from(movies).where(eq(movies.id, id)).limit(1);
    return result[0];
  }
  
  async createMovie(movie: InsertMovie): Promise<Movie> {
    const result = await db.insert(movies).values(movie).returning();
    return result[0];
  }
  
  async updateMovie(id: string, movie: Partial<InsertMovie>): Promise<Movie | undefined> {
    const result = await db.update(movies).set(movie).where(eq(movies.id, id)).returning();
    return result[0];
  }
  
  async deleteMovie(id: string): Promise<void> {
    await db.delete(movies).where(eq(movies.id, id));
  }
  
  async searchMovies(query: string): Promise<Movie[]> {
    const searchTerm = `%${query.toLowerCase()}%`;
    return await db.select().from(movies).where(
      or(
        like(movies.title, searchTerm),
        like(movies.genre, searchTerm),
        like(movies.category, searchTerm)
      )
    ).orderBy(desc(movies.createdAt));
  }
  
  // Comments
  async getComments(): Promise<Comment[]> {
    return await db.select().from(comments).orderBy(desc(comments.createdAt));
  }
  
  async getCommentsByMovieId(movieId: string): Promise<Comment[]> {
    return await db.select().from(comments)
      .where(eq(comments.movieId, movieId))
      .orderBy(desc(comments.createdAt));
  }
  
  async createComment(comment: InsertComment): Promise<Comment> {
    const result = await db.insert(comments).values(comment).returning();
    return result[0];
  }
  
  async deleteComment(id: string): Promise<void> {
    await db.delete(comments).where(eq(comments.id, id));
  }
  
  // Settings
  async getSettings(): Promise<WebsiteSettings | undefined> {
    const result = await db.select().from(websiteSettings).limit(1);
    return result[0];
  }
  
  async updateSettings(settings: Partial<InsertWebsiteSettings>): Promise<WebsiteSettings | undefined> {
    const result = await db.update(websiteSettings).set(settings).returning();
    return result[0];
  }
}

export const storage = new DrizzleStorage();
