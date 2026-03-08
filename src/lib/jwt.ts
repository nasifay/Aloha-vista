import { SignJWT, jwtVerify } from 'jose'

const secret = process.env.JWT_SECRET
if (!secret) {
  throw new Error('Missing JWT_SECRET in environment')
}

const key = new TextEncoder().encode(secret)
const alg = 'HS256'

export type AuthTokenPayload = {
  adminId: string
  email: string
}

export async function signAuthToken(payload: AuthTokenPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(key)
}

export async function verifyAuthToken(token: string) {
  const { payload } = await jwtVerify(token, key)
  return payload as AuthTokenPayload
}

export async function signResetToken(payload: AuthTokenPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(key)
}

export async function verifyResetToken(token: string) {
  const { payload } = await jwtVerify(token, key)
  return payload as AuthTokenPayload
}
