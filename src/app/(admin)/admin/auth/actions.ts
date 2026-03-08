 'use server'

import { redirect } from 'next/navigation'
import bcrypt from 'bcryptjs'

import { findAdminByEmail, updateAdminPassword } from '@/lib/admins'
import { clearAuthCookie, setAuthCookie } from '@/lib/auth-cookies'
import { signAuthToken, signResetToken, verifyResetToken } from '@/lib/jwt'
import { getMailer, getTestMessageUrl } from '@/lib/mailer'

export async function signIn(email: string, password: string) {
  const admin = await findAdminByEmail(email)
  if (!admin) {
    throw new Error('Invalid credentials')
  }

  const isValid = await bcrypt.compare(password, admin.password)
  if (!isValid) {
    throw new Error('Invalid credentials')
  }

  const token = await signAuthToken({
    adminId: admin._id.toString(),
    email: admin.email,
  })

  await setAuthCookie(token)

  redirect('/admin/dashboard')
}

export async function signOut() {
  await clearAuthCookie()
  redirect('/admin/auth/signin')
}

export async function requestPasswordReset(email: string) {
  const admin = await findAdminByEmail(email)
  if (!admin) {
    return { ok: true, delivered: true }
  }

  const token = await signResetToken({
    adminId: admin._id.toString(),
    email: admin.email,
  })

  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/admin/auth/reset-password?token=${token}`
  try {
    const transporter = await getMailer()
    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: admin.email,
      subject: 'Reset your password',
      text: `Reset your password: ${resetUrl}`,
      html: `<p>Reset your password: <a href="${resetUrl}">${resetUrl}</a></p>`,
    })

    const previewUrl = getTestMessageUrl(info)
    if (previewUrl) {
      console.log('Ethereal preview:', previewUrl)
    }
    return { ok: true, delivered: true }
  } catch (error) {
    console.error('Password reset email failed, logging URL instead.', error)
    console.log('Reset URL:', resetUrl)
    return { ok: true, delivered: false }
  }
}

export async function resetPassword(token: string, newPassword: string) {
  const payload = await verifyResetToken(token)
  const hashed = await bcrypt.hash(newPassword, 10)
  await updateAdminPassword(payload.adminId, hashed)
  redirect('/admin/auth/signin')
}
