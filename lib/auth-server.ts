import { NextRequest } from 'next/server';
import pool from './db';

export interface ServerUser {
  id: number;
  email: string;
  name?: string;
  role: 'admin' | 'gold' | 'silver' | 'platinum';
}

/**
 * Get user from request (server-side)
 * In production, use JWT tokens or session cookies
 */
export async function getServerUser(request: NextRequest): Promise<ServerUser | null> {
  // For now, we'll use a simple approach with user ID in header
  // In production, implement proper JWT/session validation
  const userId = request.headers.get('x-user-id');
  
  if (!userId) {
    return null;
  }

  const client = await pool.connect();
  try {
    const result = await client.query(
      'SELECT id, email, name, role FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows[0] as ServerUser;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  } finally {
    client.release();
  }
}

/**
 * Check if user has required role (server-side)
 */
export function hasServerRole(user: ServerUser | null, requiredRole: 'admin' | 'gold' | 'silver' | 'platinum'): boolean {
  if (!user) return false;
  
  const roleHierarchy: Record<string, number> = {
    silver: 1,
    gold: 2,
    platinum: 3,
    admin: 4,
  };

  return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
}

/**
 * Require admin role (server-side)
 */
export async function requireAdmin(request: NextRequest): Promise<ServerUser> {
  const user = await getServerUser(request);
  
  if (!user || user.role !== 'admin') {
    throw new Error('Unauthorized: Admin access required');
  }
  
  return user;
}
