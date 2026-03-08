'use client';

import { useState, useTransition } from 'react';
import {
  Search,
  MoreHorizontal,
  Trash2,
  UserPlus,
  Mail,
  Calendar,
  ShieldCheck,
  Loader2,
  Lock,
  ChevronDown,
  Check,
  ShieldAlert,
  LayoutGrid,
  Handshake,
  MessageSquareQuote,
  Briefcase,
  BarChart3,
  Users,
} from 'lucide-react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  createAdminAction,
  revokeAdminAction,
  updateAdminAccessAction,
  updateAdminPasswordAction,
} from '@/app/(admin)/admin/admins/actions';
import { ADMIN_TABS, DEFAULT_NON_ADMIN_TABS } from '@/lib/admin-tabs';

interface AdminRow {
  _id: string;
  email: string;
  role?: string;
  createdAt: string;
  canAccess?: string[];
}

interface AdminsTableProps {
  admins: AdminRow[];
  currentAdminId: string | null;
  canManageAdmins: boolean;
}

const TAB_ICONS: Record<string, any> = {
  roles: LayoutGrid,
  partners: Handshake,
  testimonials: MessageSquareQuote,
  cases: Briefcase,
  insights: BarChart3,
  admins: Users,
};

export function AdminsTable({
  admins,
  currentAdminId,
  canManageAdmins,
}: AdminsTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [adminToRevoke, setAdminToRevoke] = useState<AdminRow | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isRevoking, startRevokeTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [selectedAccess, setSelectedAccess] = useState<string[]>(DEFAULT_NON_ADMIN_TABS);
  const [adminToEdit, setAdminToEdit] = useState<AdminRow | null>(null);
  const [accessSelection, setAccessSelection] = useState<string[]>(
    DEFAULT_NON_ADMIN_TABS,
  );
  const [adminToPasswordEdit, setAdminToPasswordEdit] =
    useState<AdminRow | null>(null);
  const [passwordValue, setPasswordValue] = useState('');
  const [confirmPasswordValue, setConfirmPasswordValue] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const filteredAdmins = admins.filter((admin) =>
    admin.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const getCurrentAdminRole = () => {
    const currentAdmin = admins.find(admin => admin._id === currentAdminId);
    return currentAdmin?.role || 'admin';
  };


  const handleCreateAdmin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        await createAdminAction(formData);
        setIsDialogOpen(false);
        e.currentTarget?.reset();
        setSelectedAccess(DEFAULT_NON_ADMIN_TABS);
      } catch (err: any) {
        setError(err.message || 'Something went wrong');
      }
    });
  };


  const handleRevoke = () => {
    if (!adminToRevoke) return;

    startRevokeTransition(async () => {
      try {
        await revokeAdminAction(adminToRevoke._id);
        setAdminToRevoke(null);
      } catch (err: any) {
        alert(err.message || 'Failed to revoke access');
      }
    });
  };

  const handleUpdateAccess = () => {
    if (!adminToEdit) return;
    startTransition(async () => {
      try {
        await updateAdminAccessAction(adminToEdit._id, accessSelection);
        setAdminToEdit(null);
      } catch (err: any) {
        alert(err.message || 'Failed to update access');
      }
    });
  };

  const handleUpdatePassword = () => {
    if (!adminToPasswordEdit) return;
    if (!passwordValue || passwordValue.length < 8) {
      setPasswordError('Password must be at least 8 characters.');
      return;
    }
    if (passwordValue !== confirmPasswordValue) {
      setPasswordError('Passwords do not match.');
      return;
    }
    setPasswordError(null);
    startTransition(async () => {
      try {
        await updateAdminPasswordAction(adminToPasswordEdit._id, passwordValue);
        setAdminToPasswordEdit(null);
        setPasswordValue('');
        setConfirmPasswordValue('');
      } catch (err: any) {
        setPasswordError(err.message || 'Failed to update password');
      }
    });
  };

  const toggleAccess = (
    value: string,
    current: string[],
    setValue: (next: string[]) => void,
  ) => {
    if (current.includes(value)) {
      setValue(current.filter((tab) => tab !== value));
    } else {
      setValue([...current, value]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Revoke Confirmation Dialog */}
      <Dialog
        open={!!adminToRevoke}
        onOpenChange={(open) => !open && setAdminToRevoke(null)}
      >
        <DialogContent className="bg-white border-brand-primary-500/10 text-brand-primary-900 rounded-2xl sm:max-w-md p-6">
          <DialogHeader className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-1 w-6 bg-brand-error rounded-full" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-error font-bold">
                Security Warning
              </span>
            </div>
            <DialogTitle className="text-xl font-bold text-brand-primary-900">
              Revoke <span className="text-brand-error">Access</span>
            </DialogTitle>
            <DialogDescription className="text-brand-primary-900/60 text-sm leading-relaxed">
              Are you sure you want to revoke administrative access for{' '}
              <span className="text-brand-primary-900 font-semibold">
                {adminToRevoke?.email}
              </span>
              ? This action is permanent and cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button
              variant="ghost"
              className="flex-1 text-brand-primary-900/60 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 h-11 rounded-xl"
              onClick={() => setAdminToRevoke(null)}
              disabled={isRevoking}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-brand-error hover:bg-brand-error/90 text-white font-bold h-11 rounded-xl shadow-lg shadow-brand-error/20"
              onClick={handleRevoke}
              disabled={isRevoking}
            >
              {isRevoking ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Revoke Access'
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!adminToPasswordEdit}
        onOpenChange={(open) => {
          if (!open) {
            setAdminToPasswordEdit(null);
            setPasswordValue('');
            setConfirmPasswordValue('');
            setPasswordError(null);
          }
        }}
      >
        <DialogContent className="bg-white border-brand-primary-500/10 text-brand-primary-900 rounded-2xl sm:max-w-md p-6">
          <DialogHeader className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-1 w-6 bg-brand-guide rounded-full" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-guide font-bold">
                Credentials
              </span>
            </div>
            <DialogTitle className="text-xl font-bold text-brand-primary-900">
              Update <span className="text-brand-guide">Password</span>
            </DialogTitle>
            <DialogDescription className="text-brand-primary-900/60 text-sm leading-relaxed">
              Set a new password for{' '}
              <span className="text-brand-primary-900 font-semibold">
                {adminToPasswordEdit?.email}
              </span>
              .
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-4">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40 px-1">
              New Password
            </label>
            <Input
              type="password"
              value={passwordValue}
              onChange={(e) => setPasswordValue(e.target.value)}
              placeholder="••••••••"
              className="h-10 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-xs rounded-xl"
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40 px-1">
              Confirm Password
            </label>
            <Input
              type="password"
              value={confirmPasswordValue}
              onChange={(e) => setConfirmPasswordValue(e.target.value)}
              placeholder="••••••••"
              className="h-10 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-xs rounded-xl focus-visible:ring-brand-primary-500"
            />
          </div>

          {passwordError && (
            <p className="text-xs text-brand-error font-medium px-1">
              {passwordError}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <Button
              variant="ghost"
              className="flex-1 text-brand-primary-900/60 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 h-10 rounded-xl"
              onClick={() => setAdminToPasswordEdit(null)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-brand-guide hover:bg-brand-guide/90 text-white font-bold h-10 rounded-xl shadow-lg shadow-brand-guide/20"
              onClick={handleUpdatePassword}
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Update Password'
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!adminToEdit}
        onOpenChange={(open) => !open && setAdminToEdit(null)}
      >
        <DialogContent className="bg-white border-brand-primary-500/10 text-brand-primary-900 rounded-2xl sm:max-w-md p-6">
          <DialogHeader className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-1 w-6 bg-brand-primary-500 rounded-full" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-primary-400 font-bold">
                Access Control
              </span>
            </div>
            <DialogTitle className="text-xl font-bold text-brand-primary-900">
              Edit <span className="text-brand-primary-500">Access</span>
            </DialogTitle>
            <DialogDescription className="text-brand-primary-900/60 text-sm leading-relaxed">
              Update which dashboard tabs{' '}
              <span className="text-brand-primary-900 font-semibold">
                {adminToEdit?.email}
              </span>{' '}
              can access.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 mt-4">
            <label className="text-[9px] uppercase tracking-widest font-bold text-brand-primary-900/40 px-1">
              Allowed Tabs
            </label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full h-11 bg-brand-primary-500/5 border-brand-primary-500/10 hover:bg-brand-primary-500/10 hover:border-brand-primary-500/20 text-brand-primary-900 justify-between px-4 rounded-xl transition-all group"
                  disabled={!canManageAdmins}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    {accessSelection.length > 0 ? (
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {accessSelection.slice(0, 3).map((tabId) => {
                          const Icon = TAB_ICONS[tabId] || LayoutGrid;
                          return (
                            <div
                              key={tabId}
                              className="h-5 w-5 rounded-md bg-brand-primary-500/10 border border-brand-primary-500/5 flex items-center justify-center shrink-0"
                            >
                              <Icon className="h-2.5 w-2.5 text-brand-primary-400" />
                            </div>
                          );
                        })}
                        {accessSelection.length > 3 && (
                          <div className="h-5 w-5 rounded-md bg-brand-primary-500/5 border border-brand-primary-500/10 flex items-center justify-center shrink-0">
                            <span className="text-[8px] font-bold text-brand-primary-900">
                              +{accessSelection.length - 3}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-[11px] font-bold text-brand-primary-900/60">
                        No access selected
                      </span>
                    )}
                    <span className="text-[11px] font-bold text-brand-primary-900 ml-1">
                      {accessSelection.length} selected
                    </span>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-brand-primary-900/40 group-hover:text-brand-primary-900 transition-colors" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[calc(var(--radix-dropdown-menu-trigger-width)-32px)] sm:w-[360px] bg-white border-brand-primary-500/10 p-1.5 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                {ADMIN_TABS.map((tab) => {
                  const Icon = TAB_ICONS[tab.id] || LayoutGrid;
                  const isSelected = accessSelection.includes(tab.id);
                  return (
                    <DropdownMenuItem
                      key={tab.id}
                      onSelect={(e) => {
                        e.preventDefault();
                        toggleAccess(
                          tab.id,
                          accessSelection,
                          setAccessSelection,
                        );
                      }}
                      className={cn(
                        'flex items-center gap-2 p-1.5 rounded-lg cursor-pointer transition-all mb-0.5 last:mb-0 border border-transparent outline-none focus:bg-brand-primary-500/5 focus:text-brand-primary-900',
                        isSelected
                          ? 'bg-brand-primary-500/5 border-brand-primary-500/10'
                          : 'hover:bg-brand-primary-500/5',
                      )}
                    >
                      <div
                        className={cn(
                          'h-7 w-7 rounded-md flex items-center justify-center shrink-0 transition-colors',
                          isSelected
                            ? 'bg-brand-primary-500/10 text-brand-primary-500'
                            : 'bg-brand-primary-500/5 text-brand-primary-900/40',
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            'text-[11px] font-bold',
                            isSelected ? 'text-brand-primary-900' : 'text-brand-primary-900/40',
                          )}
                        >
                          {tab.label}
                        </p>
                      </div>
                      <div
                        className={cn(
                          'h-3.5 w-3.5 rounded-full border transition-all flex items-center justify-center',
                          isSelected
                            ? 'bg-brand-primary-500 border-brand-primary-500'
                            : 'border-brand-primary-500/20 bg-transparent',
                        )}
                      >
                        {isSelected && (
                          <Check className="size-1.5 text-white" />
                        )}
                      </div>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
            {accessSelection.length === 0 && (
              <p className="text-[10px] text-brand-error font-medium px-1">
                Select at least one tab.
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button
              variant="ghost"
              className="flex-1 text-brand-primary-900/60 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 h-11 rounded-xl"
              onClick={() => setAdminToEdit(null)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-brand-primary-500 hover:bg-brand-primary-600 text-white font-bold h-11 rounded-xl shadow-lg shadow-brand-primary-500/20"
              onClick={handleUpdateAccess}
              disabled={isPending || accessSelection.length === 0}
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Save Access'
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-primary-900/40" />
          <Input
            placeholder="Filter by email..."
            className="pl-9 h-9 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 rounded-lg focus-visible:ring-brand-primary-500 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) {
              setSelectedAccess(DEFAULT_NON_ADMIN_TABS);
            }
          }}
        >
          <DialogTrigger asChild>
            <Button
              size="sm"
              disabled={!canManageAdmins}
              className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white rounded-lg h-9 px-4 transition-all duration-200 shadow-lg shadow-brand-primary-500/20 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            >
              <UserPlus className="h-3.5 w-3.5 mr-2" />
              <span className="text-xs font-semibold">New Admin</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-white border-brand-primary-500/10 text-brand-primary-900 rounded-2xl sm:max-w-[500px] max-h-[90vh] overflow-y-scroll">
            <div className="p-8 space-y-6">
              <DialogHeader className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="h-0.5 w-4 bg-brand-primary-500 rounded-full" />
                  <span className="text-[8px] uppercase tracking-[0.3em] text-brand-primary-400 font-bold">
                    Access Control
                  </span>
                </div>
                <DialogTitle className="text-lg font-bold text-brand-primary-900">
                  Add{' '}
                  <span className="text-brand-primary-500">Administrator</span>
                </DialogTitle>
                <DialogDescription className="text-brand-primary-900/60 text-[10px]">
                  Provide credentials for the new administrative account.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleCreateAdmin} className="space-y-4">
                <input type="hidden" name="role" value="admin" />
                <input
                  type="hidden"
                  name="canAccess"
                  value={JSON.stringify(selectedAccess)}
                />
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-brand-primary-900/40 px-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-primary-900/40" />
                    <Input
                      name="email"
                      type="email"
                      placeholder="admin@alohavista.events"
                      className="pl-9 h-10 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-xs focus-visible:ring-brand-primary-500 rounded-xl placeholder:text-brand-primary-900/40"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-brand-primary-900/40 px-1">
                    Secure Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-gray-70" />
                    <Input
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-9 h-10 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 text-xs focus-visible:ring-brand-primary-500 rounded-xl placeholder:text-brand-primary-900/40"
                      required
                      minLength={8}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40 px-2">
                    Tab Access
                  </label>
                  <div className="bg-brand-primary-500/5 border border-brand-primary-500/10 rounded-xl p-4 space-y-3">
                    <p className="text-xs text-brand-primary-900/60 font-medium">
                      Select which dashboard tabs this admin can access:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ADMIN_TABS.map((tab) => {
                        const Icon = TAB_ICONS[tab.id] || LayoutGrid;
                        const isSelected = selectedAccess.includes(tab.id);
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              toggleAccess(
                                tab.id,
                                selectedAccess,
                                setSelectedAccess,
                              );
                            }}
                            className={cn(
                              'flex items-center gap-3 p-3 rounded-lg border transition-all text-left',
                              isSelected
                                ? 'bg-brand-primary-500/10 border-brand-primary-500/20 text-brand-primary-900'
                                : 'bg-white border-brand-primary-500/10 text-brand-primary-900/60 hover:bg-brand-primary-500/5 hover:border-brand-primary-500/20',
                            )}
                          >
                            <div
                              className={cn(
                                'h-8 w-8 rounded-md flex items-center justify-center shrink-0 transition-colors',
                                isSelected
                                  ? 'bg-brand-primary-500/20 text-brand-primary-500'
                                  : 'bg-brand-primary-500/10 text-brand-primary-900/40',
                              )}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold leading-none">
                                {tab.label}
                              </p>
                            </div>
                            <div
                              className={cn(
                                'h-4 w-4 rounded-full border transition-all flex items-center justify-center shrink-0',
                                isSelected
                                  ? 'bg-brand-primary-500 border-brand-primary-500'
                                  : 'border-brand-primary-500/20 bg-transparent',
                              )}
                            >
                              {isSelected && (
                                <Check className="size-2 text-white" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {selectedAccess.length > 0 && (
                      <div className="flex items-center gap-2 pt-2 border-t border-brand-primary-500/10">
                        <div className="flex -space-x-1.5">
                          {selectedAccess.slice(0, 4).map((tabId) => {
                            const Icon = TAB_ICONS[tabId] || LayoutGrid;
                            return (
                              <div
                                key={tabId}
                                className="h-6 w-6 rounded-md bg-brand-primary-500/10 border border-brand-primary-500/5 flex items-center justify-center"
                              >
                                <Icon className="h-3 w-3 text-brand-primary-400" />
                              </div>
                            );
                          })}
                          {selectedAccess.length > 4 && (
                            <div className="h-6 w-6 rounded-md bg-brand-primary-500/5 border border-brand-primary-500/10 flex items-center justify-center">
                              <span className="text-[9px] font-bold text-brand-primary-900">
                                +{selectedAccess.length - 4}
                              </span>
                            </div>
                          )}
                        </div>
                        <span className="text-xs font-semibold text-brand-primary-900">
                          {selectedAccess.length} tab{selectedAccess.length !== 1 ? 's' : ''} selected
                        </span>
                      </div>
                    )}
                  </div>
                  {selectedAccess.length === 0 && (
                    <p className="text-xs text-brand-error font-medium px-2">
                      Please select at least one tab access.
                    </p>
                  )}
                </div>

                {error && (
                  <p className="text-[10px] text-brand-error font-medium px-1 bg-brand-error/10 py-1.5 rounded-lg text-center">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={isPending || selectedAccess.length === 0}
                  className="w-full h-10 bg-brand-primary-500 hover:bg-brand-primary-600 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-brand-primary-500/20"
                >
                  {isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    'Initialize Account'
                  )}
                </Button>
              </form>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-xl border border-brand-primary-500/10 bg-brand-primary-500/[0.02] backdrop-blur-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-brand-primary-500/[0.03]">
            <TableRow className="hover:bg-transparent border-brand-primary-500/10">
              <TableHead className="h-10 text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40">
                Administrator
              </TableHead>
              <TableHead className="h-10 text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40">
                Role
              </TableHead>
              <TableHead className="h-10 text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40">
                Status
              </TableHead>
              <TableHead className="h-10 text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40">
                Joined Date
              </TableHead>
              <TableHead className="h-10 text-right text-[10px] uppercase tracking-widest font-bold text-brand-primary-900/40 px-6">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAdmins.length > 0 ? (
              filteredAdmins.map((admin) => {
                const isCurrentAdmin =
                  !!currentAdminId &&
                  admin._id.toString() === currentAdminId.toString();
                return (
                  <TableRow
                    key={admin._id}
                    className={cn(
                      'transition-colors border-brand-primary-500/5 group',
                      isCurrentAdmin
                        ? 'bg-brand-primary-500/[0.04] hover:bg-brand-primary-500/[0.06] border-brand-primary-500/30'
                        : 'hover:bg-brand-primary-500/[0.02]',
                    )}
                  >
                    <TableCell className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-brand-primary-500/10 border border-brand-primary-500/20 flex items-center justify-center transition-transform group-hover:scale-105">
                          <ShieldCheck className="h-4 w-4 text-brand-primary-400" />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm text-brand-primary-900 leading-none">
                              {admin.email.split('@')[0]}
                            </span>
                            {isCurrentAdmin && (
                              <Badge className="bg-brand-primary-500/20 text-brand-primary-400 border-brand-primary-500/30 text-[9px] py-0 px-1.5 h-4 rounded-md font-bold uppercase tracking-wider">
                                You
                              </Badge>
                            )}
                          </div>
                          <span className="text-[10px] text-brand-primary-900/40 flex items-center gap-1">
                            <Mail className="h-2.5 w-2.5" />
                            {admin.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className={cn(
                            'text-[9px] py-0 px-2 rounded-md font-bold uppercase tracking-wider border-none',
                            admin.role === 'super-admin'
                              ? 'bg-brand-guide/20 text-brand-guide'
                              : 'bg-brand-info/20 text-brand-info',
                          )}
                        >
                          {admin.role || 'Admin'}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <Badge
                        variant="outline"
                        className="bg-brand-success/10 text-brand-success border-brand-success/20 text-[9px] py-0 px-2 rounded-md font-bold uppercase tracking-wider"
                      >
                        Active
                      </Badge>
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex items-center gap-2 text-xs text-brand-primary-900/40 font-medium">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {new Date(admin.createdAt).toLocaleDateString(
                            undefined,
                            { month: 'short', day: 'numeric', year: 'numeric' },
                          )}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-right px-6">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={isRevoking || !canManageAdmins}
                            className="h-8 w-8 text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 rounded-full transition-all disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isRevoking ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <MoreHorizontal className="h-4 w-4" />
                            )}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="end"
                          className="w-48 bg-white border-brand-primary-500/10 text-brand-primary-900 p-1.5 rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200"
                        >
                          <div className="px-2 py-1.5 mb-1">
                            <p className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest">
                              Actions
                            </p>
                          </div>

                          <DropdownMenuItem
                            onSelect={() => {
                              navigator.clipboard.writeText(admin.email);
                            }}
                            className="flex items-center gap-2.5 p-1.5 rounded-xl cursor-pointer transition-all mb-0.5 border border-transparent outline-none focus:bg-brand-primary-500/5 focus:text-brand-primary-900 hover:bg-brand-primary-500/5 group/item"
                          >
                            <div className="h-7 w-7 rounded-md bg-brand-primary-500/5 flex items-center justify-center shrink-0 group-hover/item:bg-brand-primary-500/10 transition-colors">
                              <Mail className="h-3.5 w-3.5 text-brand-primary-900/40" />
                            </div>
                            <span className="text-[11px] font-bold text-brand-primary-900/60 group-hover/item:text-brand-primary-900 transition-colors">
                              Copy Email
                            </span>
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            onSelect={() => setAdminToPasswordEdit(admin)}
                            className="flex items-center gap-2.5 p-1.5 rounded-xl cursor-pointer transition-all mb-0.5 border border-transparent outline-none focus:bg-brand-guide/10 focus:text-brand-guide hover:bg-brand-guide/10 hover:text-brand-guide group/item"
                          >
                            <div className="h-7 w-7 rounded-md bg-brand-guide/10 flex items-center justify-center shrink-0 group-hover/item:bg-brand-guide/20 transition-colors">
                              <Lock className="h-3.5 w-3.5 text-brand-guide" />
                            </div>
                            <span className="text-[11px] font-bold transition-colors">
                              Change Password
                            </span>
                          </DropdownMenuItem>

                          {!isCurrentAdmin && admin.role !== 'super-admin' && (
                            <>
                              <DropdownMenuItem
                                onSelect={() => {
                                  setAdminToEdit(admin);
                                  setAccessSelection(
                                    admin.canAccess?.length
                                      ? admin.canAccess
                                      : DEFAULT_NON_ADMIN_TABS,
                                  );
                                }}
                                className="flex items-center gap-2.5 p-1.5 rounded-xl cursor-pointer transition-all mb-0.5 border border-transparent outline-none focus:bg-brand-primary-500/10 focus:text-brand-primary-400 hover:bg-brand-primary-500/10 hover:text-brand-primary-400 group/item"
                              >
                                <div className="h-7 w-7 rounded-md bg-brand-primary-500/10 flex items-center justify-center shrink-0 group-hover/item:bg-brand-primary-500/20 transition-colors">
                                  <ShieldCheck className="h-3.5 w-3.5 text-brand-primary-400" />
                                </div>
                                <span className="text-[11px] font-bold transition-colors">
                                  Edit Access
                                </span>
                              </DropdownMenuItem>

                              <DropdownMenuSeparator className="bg-brand-primary-500/10 my-1" />
                              <DropdownMenuItem
                                onSelect={() => setAdminToRevoke(admin)}
                                className="flex items-center gap-2.5 p-1.5 rounded-xl cursor-pointer transition-all border border-transparent outline-none focus:bg-brand-error/10 focus:text-brand-error hover:bg-brand-error/10 text-brand-error group/item"
                              >
                                <div className="h-7 w-7 rounded-md bg-brand-error/10 flex items-center justify-center shrink-0 group-hover/item:bg-brand-error/20 transition-colors">
                                  <Trash2 className="h-3.5 w-3.5" />
                                </div>
                                <span className="text-[11px] font-bold transition-colors">
                                  Revoke Access
                                </span>
                              </DropdownMenuItem>
                            </>
                          )}

                          {admin.role === 'super-admin' && !isCurrentAdmin && (
                            <div className="px-2 py-1.5">
                              <p className="text-[9px] text-brand-guide/60 font-medium italic text-center">
                                Super admin accounts cannot be modified
                              </p>
                            </div>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="h-32 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 opacity-40">
                    <Search className="h-8 w-8 mb-2" />
                    <p className="text-sm font-medium">
                      No administrators found
                    </p>
                    <p className="text-xs">Try adjusting your search filters</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between px-2">
        <p className="text-[10px] text-brand-primary-900/40 uppercase tracking-[0.2em] font-bold">
          System Records: {filteredAdmins.length}
        </p>
        <p className="text-[10px] text-brand-primary-900/20 italic">
          Last synchronized: Just now
        </p>
      </div>
    </div>
  );
}
