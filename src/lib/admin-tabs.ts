export type AdminTab = {
  id: string
  label: string
}

export const ADMIN_TABS: AdminTab[] = [
  { id: 'events', label: 'Events' },
  { id: 'memberships', label: 'Investors' },
  { id: 'partners', label: 'Partners' },
  { id: 'member-stories', label: 'Social Proof' },
  { id: 'pages', label: 'Pages' },
  { id: 'site-settings', label: 'Site Settings' },
  { id: 'social-media', label: 'Social Media' },
  { id: 'inquiries', label: 'Contacts' },
  { id: 'admins', label: 'Admins' },
]

export const ALL_ADMIN_TAB_IDS = ADMIN_TABS.map((tab) => tab.id)
export const DEFAULT_NON_ADMIN_TABS = ADMIN_TABS.filter(
  (tab) => tab.id !== 'admins',
).map((tab) => tab.id)
