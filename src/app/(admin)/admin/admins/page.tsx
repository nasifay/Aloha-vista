import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Admins Management',
};

export default async function AdminsListPage() {
  redirect('/admin/dashboard');
}
