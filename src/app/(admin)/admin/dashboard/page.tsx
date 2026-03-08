import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EventsSection } from '@/components/admin/dashboard/EventsSection';
import { MembershipsSection } from '@/components/admin/dashboard/MembershipsSection';
import { PartnersSection } from '@/components/admin/dashboard/PartnersSection';
import { MemberStoriesSection } from '@/components/admin/dashboard/MemberStoriesSection';
import { PagesSection } from '@/components/admin/dashboard/PagesSection';
import { SiteSettingsSection } from '@/components/admin/dashboard/SiteSettingsSection';
import { InquiriesSection } from '@/components/admin/dashboard/InquiriesSection';
import { AdminsTable } from '@/components/admin/AdminsTable';
import SocialMediaManagement from '@/app/(admin)/admin/social-media/page';
import { listAdmins } from '@/lib/admins';
import { canManageAdmins, getCurrentAdminSession } from '@/lib/auth-cookies';
import {
  ADMIN_TABS,
  ALL_ADMIN_TAB_IDS,
  DEFAULT_NON_ADMIN_TABS,
} from '@/lib/admin-tabs';
import { signOut } from '@/app/(admin)/admin/auth/actions';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const session = await getCurrentAdminSession();
  const canManage = canManageAdmins(session);
  const currentAdminId = session?._id?.toString?.() ?? null;

  const allowedTabs = canManage
    ? ALL_ADMIN_TAB_IDS
    : session?.canAccess?.length
      ? session.canAccess
      : DEFAULT_NON_ADMIN_TABS;
  const visibleTabs = ADMIN_TABS.filter((tab) => allowedTabs.includes(tab.id));
  const defaultTab = visibleTabs[0]?.id ?? 'events';
  const admins = allowedTabs.includes('admins') ? await listAdmins() : [];
  const serializedAdmins = admins.map((admin) => ({
    ...admin,
    _id: admin._id.toString(),
    createdAt: admin.createdAt.toISOString(),
    canAccess: admin.canAccess ?? [],
  }));

  return (
    <main className="min-h-screen pt-12 pb-16">
      <div className="mx-auto max-w-5xl px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="h-1 w-8 bg-brand-primary-500 rounded-full" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-primary-400 font-bold">
                Control Center
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-primary-900">
              Aloha Vista <span className="text-brand-primary-500">Admin</span>
            </h1>
            <p className="text-sm text-brand-primary-900/60 max-w-xl leading-relaxed">
              Manage events, memberships, partnerships, and networking content
              from a single interface.
            </p>
          </div>

          <form action={signOut} className="self-start md:self-end pr-4">
            <button
              type="submit"
              className="text-[11px] font-semibold text-brand-primary-900/40 hover:text-brand-primary-900 underline underline-offset-4 decoration-brand-primary-900/20 hover:decoration-brand-primary-900/60 transition-colors"
            >
              Sign out
            </button>
          </form>
        </div>

        {visibleTabs.length === 0 ? (
          <div className="rounded-2xl border border-brand-primary-500/10 bg-brand-primary-500/5 p-6 text-sm text-brand-primary-900/60">
            You do not have access to any admin dashboard tabs. Contact a
            super-admin to update your access.
          </div>
        ) : (
          <Tabs defaultValue={defaultTab} className="space-y-8">
            <div className="overflow-x-auto no-scrollbar pb-2">
              <TabsList className="bg-brand-primary-500/5 border border-brand-primary-500/10 p-1 rounded-xl inline-flex">
                {visibleTabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="text-xs font-semibold px-4 py-2 rounded-lg data-[state=active]:bg-brand-primary-500 text-brand-primary-900/60 hover:text-brand-primary-900 cursor-pointer data-[state=active]:text-white transition-all"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {allowedTabs.includes('events') && (
              <TabsContent
                value="events"
                className="mt-0 focus-visible:outline-none"
              >
                <EventsSection />
              </TabsContent>
            )}
            {allowedTabs.includes('memberships') && (
              <TabsContent
                value="memberships"
                className="mt-0 focus-visible:outline-none"
              >
                <MembershipsSection />
              </TabsContent>
            )}
            {allowedTabs.includes('partners') && (
              <TabsContent
                value="partners"
                className="mt-0 focus-visible:outline-none"
              >
                <PartnersSection />
              </TabsContent>
            )}
            {allowedTabs.includes('member-stories') && (
              <TabsContent
                value="member-stories"
                className="mt-0 focus-visible:outline-none"
              >
                <MemberStoriesSection />
              </TabsContent>
            )}
            {allowedTabs.includes('pages') && (
              <TabsContent
                value="pages"
                className="mt-0 focus-visible:outline-none"
              >
                <PagesSection />
              </TabsContent>
            )}
            {allowedTabs.includes('site-settings') && (
              <TabsContent
                value="site-settings"
                className="mt-0 focus-visible:outline-none"
              >
                <SiteSettingsSection />
              </TabsContent>
            )}
            {allowedTabs.includes('inquiries') && (
              <TabsContent
                value="inquiries"
                className="mt-0 focus-visible:outline-none"
              >
                <InquiriesSection />
              </TabsContent>
            )}
            {allowedTabs.includes('social-media') && (
              <TabsContent
                value="social-media"
                className="mt-0 focus-visible:outline-none"
              >
                <SocialMediaManagement />
              </TabsContent>
            )}
            {allowedTabs.includes('admins') && (
              <TabsContent
                value="admins"
                className="mt-0 focus-visible:outline-none"
              >
                <AdminsTable
                  admins={serializedAdmins}
                  currentAdminId={currentAdminId}
                  canManageAdmins={canManage}
                />
              </TabsContent>
            )}
          </Tabs>
        )}
      </div>
    </main>
  );
}
