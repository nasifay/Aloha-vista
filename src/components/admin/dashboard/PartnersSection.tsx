'use client';

import { useEffect, useState, useTransition } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Handshake,
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  Image as ImageIcon,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import {
  createPartnerAction,
  updatePartnerAction,
  deletePartnerAction,
  getPartnersAction,
} from '@/app/(admin)/admin/partners/actions';
import {
  PartnerFormSchema,
  type PartnerFormValues,
} from '@/lib/partners-schema';
import { ImageUpload } from '@/components/admin/ImageUpload';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface SerializedPartner {
  _id: string;
  name: string;
  imageUrl: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

const defaultFormData: PartnerFormValues = {
  name: '',
  imageUrl: '',
};

function PartnerForm({
  partner,
  onClose,
  onSuccess,
}: {
  partner?: SerializedPartner | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors },
  } = useForm<PartnerFormValues>({
    resolver: zodResolver(PartnerFormSchema),
    defaultValues: partner
      ? {
        name: partner.name,
        imageUrl: partner.imageUrl,
      }
      : defaultFormData,
  });

  useEffect(() => {
    reset(
      partner
        ? {
          name: partner.name,
          imageUrl: partner.imageUrl,
        }
        : defaultFormData,
    );
  }, [partner, reset]);

  const onSubmit = async (data: PartnerFormValues) => {
    startTransition(async () => {
      const form = new FormData();
      form.append('name', data.name);
      form.append('imageUrl', data.imageUrl);

      try {
        const result = partner
          ? await updatePartnerAction(partner._id, form)
          : await createPartnerAction(form);

        if (!result?.success) {
          const errors = result?.errors as
            | {
              fieldErrors?: Record<string, string[]>;
              formErrors?: string[];
            }
            | undefined;
          const fieldErrors = errors?.fieldErrors ?? {};
          Object.entries(fieldErrors).forEach(([key, messages]) => {
            if (Array.isArray(messages) && messages[0]) {
              setError(key as keyof PartnerFormValues, {
                message: messages[0],
              });
            }
          });
          if (errors?.formErrors && errors.formErrors[0]) {
            setError('root', { message: errors.formErrors[0] });
          }
          return;
        }

        onSuccess();
        onClose();
      } catch (error) {
        console.error('Error saving partner:', error);
        setError('root', { message: 'Failed to save partner.' });
      }
    });
  };

  return (
    <div className="bg-white border border-brand-primary-500/10 rounded-2xl overflow-hidden shadow-xl">
      <div className="flex items-center justify-between p-6 border-b border-brand-primary-500/10 bg-brand-primary-500/5">
        <div>
          <h2 className="text-xl font-bold text-brand-primary-900 flex items-center gap-2">
            {partner ? (
              <Edit className="w-5 h-5 text-brand-primary-500" />
            ) : (
              <Plus className="w-5 h-5 text-brand-primary-500" />
            )}
            {partner ? 'Edit Partner' : 'New Partner'}
          </h2>
          <p className="text-xs text-brand-primary-900/40 mt-1">
            {partner
              ? 'Update the partner details.'
              : 'Add a new partner logo and name.'}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 h-8 w-8 p-0"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-4 sm:p-6 space-y-8 sm:space-y-10 max-w-4xl mx-auto"
      >
        <div className="space-y-6 bg-brand-primary-500/[0.02] p-4 sm:p-6 rounded-2xl border border-brand-primary-500/10 shadow-sm">
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
              Partner Name
            </label>
            <Input
              {...register('name')}
              placeholder="e.g. AWS, Microsoft, Google"
              className="bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 h-12 sm:h-14 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 focus:ring-brand-primary-500/20 transition-all text-lg font-medium"
              required
            />
            {errors.name?.message ? (
              <p className="text-xs text-red-400 font-medium mt-1 px-1">
                {errors.name.message}
              </p>
            ) : null}
          </div>

          {errors.root?.message ? (
            <p className="text-sm text-red-400 font-medium bg-red-400/10 p-3 rounded-lg border border-red-400/20">
              {errors.root.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-4">
          <label className="block text-xs font-semibold text-brand-primary-900/40 uppercase tracking-wider px-1">
            Partner Logo
          </label>
          <div className="rounded-2xl overflow-hidden border border-brand-primary-500/10 shadow-2xl bg-brand-primary-500/5">
            <Controller
              control={control}
              name="imageUrl"
              render={({ field }) => (
                <ImageUpload
                  value={field.value ?? ''}
                  onChange={field.onChange}
                  route="partnerImage"
                />
              )}
            />
          </div>
          {errors.imageUrl?.message ? (
            <p className="text-xs text-red-400 font-medium mt-1 px-1">
              {errors.imageUrl.message}
            </p>
          ) : null}
        </div>

        <div className="pt-10 border-t border-brand-primary-500/10 flex flex-col sm:flex-row items-center justify-end gap-4">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="w-full sm:w-auto text-brand-primary-900/40 hover:text-brand-primary-900 h-12 px-10 hover:bg-brand-primary-500/5 cursor-pointer text-base"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-lg shadow-brand-primary-500/20 h-12 px-12 font-bold transition-all active:scale-[0.98] cursor-pointer text-base"
          >
            {isPending
              ? 'Saving...'
              : partner
                ? 'Update Partner'
                : 'Add Partner'}
          </Button>
        </div>
      </form>
    </div>
  );
}

function PartnerCard({
  partner,
  onEdit,
  onRefresh,
}: {
  partner: SerializedPartner;
  onEdit: () => void;
  onRefresh: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleDelete = () => {
    startTransition(async () => {
      await deletePartnerAction(partner._id);
      setIsDeleteDialogOpen(false);
      onRefresh();
    });
  };

  return (
    <div className="w-full border border-brand-primary-500/10 rounded-2xl bg-brand-primary-500/[0.03] p-5 hover:border-brand-primary-500/30 hover:bg-brand-primary-500/5 transition-all group overflow-hidden">
      <div className="flex items-start gap-6">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-xl border border-brand-primary-500/10 overflow-hidden bg-brand-primary-500/5 flex items-center justify-center group-hover:bg-brand-primary-500/10 transition-colors shadow-inner">
            {partner.imageUrl ? (
              <img
                src={partner.imageUrl}
                alt={partner.name}
                className="w-full h-full object-cover p-2 transition-transform duration-500 group-hover:scale-110 rounded-full"
              />
            ) : (
              <ImageIcon className="w-8 h-8 text-brand-primary-900/40" />
            )}
          </div>
          <div className="absolute -bottom-1.5 -right-1.5">
            <div className="h-6 w-6 rounded-lg flex items-center justify-center border-2 border-brand-primary-500/20 shadow-lg bg-brand-primary-500 text-white">
              <Handshake className="w-3 h-3" />
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0 py-1">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="min-w-0">
              <h3 className="text-brand-primary-900 text-lg font-bold truncate leading-none mb-2 group-hover:text-brand-primary-600 transition-colors">
                {partner.name}
              </h3>
              <p className="text-xs text-brand-primary-900/40 font-medium truncate flex items-center gap-2">
                Ecosystem Partner
                <span className="w-1 h-1 rounded-full bg-brand-primary-900/20" />
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(partner.publishedAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 duration-200">
              <button
                onClick={onEdit}
                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-brand-primary-500/10 hover:text-brand-primary-600 transition-colors cursor-pointer"
                title="Edit Partner"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsDeleteDialogOpen(true)}
                disabled={isPending}
                className="p-2 rounded-lg text-brand-primary-900/40 hover:bg-red-500/10 hover:text-red-500 transition-colors cursor-pointer"
                title="Delete Partner"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="h-1.5 flex-1 bg-brand-primary-500/10 rounded-full overflow-hidden">
              <div className="h-full bg-brand-primary-500/40 w-full rounded-full" />
            </div>
            <span className="text-[10px] text-brand-primary-900/40 font-mono uppercase tracking-widest">
              Active Partner
            </span>
          </div>
        </div>
      </div>

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="max-w-md bg-white border-brand-primary-500/10 text-brand-primary-900 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-brand-primary-900 flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-500" />
              Delete Partner
            </DialogTitle>
            <DialogDescription className="text-brand-primary-900/60 pt-2">
              Are you sure you want to delete{' '}
              <span className="text-brand-primary-900 font-medium">"{partner.name}"</span>?
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6 flex gap-3">
            <DialogClose asChild>
              <Button
                variant="ghost"
                className="text-brand-primary-900/40 hover:text-brand-primary-900 hover:bg-brand-primary-500/5 cursor-pointer"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              onClick={handleDelete}
              disabled={isPending}
              className="bg-red-500 hover:bg-red-600 text-white px-6 font-semibold shadow-lg shadow-red-500/20 cursor-pointer"
            >
              {isPending ? 'Deleting...' : 'Delete Permanently'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function PartnersSection() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('view');
  const [editingPartner, setEditingPartner] =
    useState<SerializedPartner | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const partnersQuery = useQuery({
    queryKey: ['admin-partners'],
    queryFn: () => getPartnersAction(),
    enabled: activeTab === 'view' || activeTab === 'add',
  });

  const partners = partnersQuery.data?.results ?? [];
  const filteredPartners = partners.filter((partner) => {
    if (!searchQuery) return true;
    return partner.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleEdit = (partner: SerializedPartner) => {
    setEditingPartner(partner);
    setActiveTab('add');
  };

  const handleCreate = () => {
    setEditingPartner(null);
    setActiveTab('add');
  };

  const handleCloseForm = () => {
    setActiveTab('view');
    setEditingPartner(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-brand-primary-900">Partners</h2>
        <p className="text-sm text-brand-primary-900/60">
          Manage ecosystem partners and collaborations.
        </p>
      </div>

      <Tabs value={activeTab} className="w-full">
        <TabsContent
          value="view"
          className="space-y-6 border-none p-0 outline-none"
        >
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-brand-primary-500/[0.02] border border-brand-primary-500/10 p-4 rounded-2xl">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-primary-900/40" />
                <Input
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-brand-primary-500/5 border-brand-primary-500/10 text-brand-primary-900 placeholder:text-brand-primary-900/40 focus:border-brand-primary-500/50 transition-colors h-11"
                />
              </div>
            </div>

            <Button
              onClick={handleCreate}
              className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white shadow-lg shadow-brand-primary-500/20 h-11 px-6 font-bold transition-all active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Partner
            </Button>
          </div>

          {partnersQuery.isLoading && partners.length === 0 ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-primary-500" />
            </div>
          ) : filteredPartners.length === 0 ? (
            <div className="rounded-2xl border border-brand-primary-500/10 bg-brand-primary-500/5 backdrop-blur-md p-16 flex flex-col items-center justify-center text-center space-y-4">
              <div className="h-16 w-16 rounded-2xl bg-brand-primary-500/10 border border-brand-primary-500/20 flex items-center justify-center shadow-inner">
                <Handshake className="h-8 w-8 text-brand-primary-500" />
              </div>
              <div className="space-y-1.5">
                <p className="text-brand-primary-900 text-lg font-bold">
                  No partners found
                </p>
                <p className="text-brand-primary-900/40 text-sm max-w-xs mx-auto">
                  {searchQuery
                    ? "We couldn't find any partners matching your search query."
                    : 'Expand your ecosystem by adding your first strategic partner.'}
                </p>
              </div>
              {searchQuery && (
                <Button
                  variant="ghost"
                  onClick={() => setSearchQuery('')}
                  className="text-brand-primary-400 hover:text-brand-primary-300 hover:bg-brand-primary-500/5 mt-2"
                >
                  Clear search
                </Button>
              )}
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredPartners.map((partner) => (
                <PartnerCard
                  key={partner._id}
                  partner={partner}
                  onEdit={() => handleEdit(partner)}
                  onRefresh={() =>
                    queryClient.invalidateQueries({
                      queryKey: ['admin-partners'],
                    })
                  }
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="add" className="border-none p-0 outline-none">
          <PartnerForm
            partner={editingPartner}
            onClose={handleCloseForm}
            onSuccess={() => {
              queryClient.invalidateQueries({
                queryKey: ['admin-partners'],
              });
              handleCloseForm();
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
