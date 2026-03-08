import { cookies } from 'next/headers';
import { verifyAuthToken } from '@/lib/jwt';
import { findAdminById, type AdminPublic } from '@/lib/admins';

const AUTH_COOKIE = 'admin_token';

export async function setAuthCookie(token: string) {
  const store = await cookies();
  store.set(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
}

export async function clearAuthCookie() {
  const store = await cookies();
  store.delete(AUTH_COOKIE);
}

export async function getCurrentAdminSession(): Promise<AdminPublic | null> {
  const store = await cookies();
  const token = store.get(AUTH_COOKIE)?.value;
  if (!token) return null;

  try {
    const payload = await verifyAuthToken(token);
    if (
      typeof payload.email !== 'string' ||
      typeof payload.adminId !== 'string'
    ) {
      return null;
    }
    const admin = await findAdminById(payload.adminId);
    if (!admin) return null;
    const { password: _password, ...publicAdmin } = admin;
    return publicAdmin;
  } catch {
    return null;
  }
}

export function canManageAdmins(admin: AdminPublic | null | undefined) {
  return admin?.role === 'super-admin';
}
