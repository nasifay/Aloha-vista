'use client';

import {
  useEditor,
  EditorContent,
  type Editor,
  useEditorState,
} from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Link as LinkIcon,
  Code,
  Image as ImageIcon,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Highlighter,
  Type,
  Strikethrough,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

function ToolbarButton({
  onClick,
  isActive,
  disabled,
  children,
  tooltip,
}: {
  onClick: () => void;
  isActive?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  tooltip: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onMouseDown={(event) => {
            event.preventDefault();
          }}
          onClick={onClick}
          disabled={disabled}
          className={cn(
            'p-2 rounded-md transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed',
            isActive
              ? 'bg-brand-primary-500 text-white shadow-lg shadow-brand-primary-500/20'
              : 'text-brand-primary-900/40 hover:bg-brand-primary-500/5 hover:text-brand-primary-900',
          )}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent className="bg-white border border-brand-primary-500/10 text-brand-primary-900">
        <p>{tooltip}</p>
      </TooltipContent>
    </Tooltip>
  );
}

function LinkMenu({
  editor,
  isOpen,
  onClose,
}: {
  editor: Editor;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (isOpen) {
      setUrl(editor.getAttributes('link').href || '');
    }
  }, [isOpen, editor]);

  const onSave = useCallback(() => {
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
    } else {
      editor
        .chain()
        .focus()
        .extendMarkRange('link')
        .setLink({ href: url })
        .run();
    }
    onClose();
  }, [editor, url, onClose]);

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-brand-primary-500/10 bg-white p-3 shadow-xl z-50 animate-in fade-in zoom-in-95 duration-200">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-brand-primary-900/40 uppercase tracking-widest">
            Edit Link
          </span>
          <button
            onClick={onClose}
            className="text-brand-primary-900/40 hover:text-brand-primary-900 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
        <div className="flex gap-2">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onSave();
              if (e.key === 'Escape') onClose();
            }}
            placeholder="Paste or type link..."
            className="flex-1 bg-brand-primary-500/5 border border-brand-primary-500/10 rounded-lg px-3 py-1.5 text-sm text-brand-primary-900 focus:outline-none focus:border-brand-primary-500/50 transition-colors"
            autoFocus
          />
          <button
            onClick={onSave}
            className="bg-brand-primary-500 hover:bg-brand-primary-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            Apply
          </button>
        </div>
        {editor.getAttributes('link').href && (
          <button
            onClick={() => {
              editor.chain().focus().extendMarkRange('link').unsetLink().run();
              onClose();
            }}
            className="w-full text-center py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors cursor-pointer"
          >
            Remove link
          </button>
        )}
      </div>
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor | null }) {
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const editorState = useEditorState({
    editor,
    selector: ({ editor }) => ({
      isBold: editor?.isActive('bold') ?? false,
      isItalic: editor?.isActive('italic') ?? false,
      isUnderline: editor?.isActive('underline') ?? false,
      isStrike: editor?.isActive('strike') ?? false,
      isHighlight: editor?.isActive('highlight') ?? false,
      isCode: editor?.isActive('code') ?? false,
      isH1: editor?.isActive('heading', { level: 1 }) ?? false,
      isH2: editor?.isActive('heading', { level: 2 }) ?? false,
      isH3: editor?.isActive('heading', { level: 3 }) ?? false,
      isAlignLeft: editor?.isActive({ textAlign: 'left' }) ?? false,
      isAlignCenter: editor?.isActive({ textAlign: 'center' }) ?? false,
      isAlignRight: editor?.isActive({ textAlign: 'right' }) ?? false,
      isBulletList: editor?.isActive('bulletList') ?? false,
      isOrderedList: editor?.isActive('orderedList') ?? false,
      isBlockquote: editor?.isActive('blockquote') ?? false,
      isLink: editor?.isActive('link') ?? false,
      canUndo: editor?.can().undo() ?? false,
      canRedo: editor?.can().redo() ?? false,
    }),
  }) ?? {
    isBold: false,
    isItalic: false,
    isUnderline: false,
    isStrike: false,
    isHighlight: false,
    isCode: false,
    isH1: false,
    isH2: false,
    isH3: false,
    isAlignLeft: false,
    isAlignCenter: false,
    isAlignRight: false,
    isBulletList: false,
    isOrderedList: false,
    isBlockquote: false,
    isLink: false,
    canUndo: false,
    canRedo: false,
  };

  if (!editor) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-0.5 p-1.5 border-b border-brand-primary-500/10 bg-brand-primary-500/5">
      <div className="flex items-center gap-0.5 mr-1">
        <ToolbarButton
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editorState.canUndo}
          tooltip="Undo"
        >
          <Undo className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editorState.canRedo}
          tooltip="Redo"
        >
          <Redo className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <div className="w-px h-6 bg-brand-primary-500/10 mx-1" />

      <div className="flex items-center gap-0.5 mr-1">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editorState.isBold}
          tooltip="Bold"
        >
          <Bold className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editorState.isItalic}
          tooltip="Italic"
        >
          <Italic className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          isActive={editorState.isUnderline}
          tooltip="Underline"
        >
          <UnderlineIcon className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          isActive={editorState.isStrike}
          tooltip="Strikethrough"
        >
          <Strikethrough className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          isActive={editorState.isHighlight}
          tooltip="Highlight"
        >
          <Highlighter className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleCode().run()}
          isActive={editorState.isCode}
          tooltip="Inline Code"
        >
          <Code className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <div className="w-px h-6 bg-brand-primary-500/10 mx-1" />

      <div className="flex items-center gap-0.5 mr-1">
        <ToolbarButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          isActive={editorState.isH1}
          tooltip="Heading 1"
        >
          <Heading1 className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          isActive={editorState.isH2}
          tooltip="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          isActive={editorState.isH3}
          tooltip="Heading 3"
        >
          <Heading3 className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <div className="w-px h-6 bg-brand-primary-500/10 mx-1" />

      <div className="flex items-center gap-0.5 mr-1">
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          isActive={editorState.isAlignLeft}
          tooltip="Align Left"
        >
          <AlignLeft className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          isActive={editorState.isAlignCenter}
          tooltip="Align Center"
        >
          <AlignCenter className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          isActive={editorState.isAlignRight}
          tooltip="Align Right"
        >
          <AlignRight className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <div className="w-px h-6 bg-brand-primary-500/10 mx-1" />

      <div className="flex items-center gap-0.5 mr-1">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editorState.isBulletList}
          tooltip="Bullet List"
        >
          <List className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editorState.isOrderedList}
          tooltip="Ordered List"
        >
          <ListOrdered className="w-4 h-4" />
        </ToolbarButton>
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          isActive={editorState.isBlockquote}
          tooltip="Quote"
        >
          <Quote className="w-4 h-4" />
        </ToolbarButton>
      </div>

      <div className="w-px h-6 bg-brand-primary-500/10 mx-1" />

      <div className="flex items-center gap-0.5">
        <div className="relative">
          <ToolbarButton
            onClick={() => setIsLinkOpen(!isLinkOpen)}
            isActive={editorState.isLink}
            tooltip="Add Link"
          >
            <LinkIcon className="w-4 h-4" />
          </ToolbarButton>
          <LinkMenu
            editor={editor}
            isOpen={isLinkOpen}
            onClose={() => setIsLinkOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}

export function RichTextEditor({
  content,
  onChange,
  placeholder = 'Start writing your content...',
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Highlight.configure({
        multicolor: true,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-brand-primary-400 underline cursor-pointer',
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: 'rounded-lg border border-brand-primary-500/10 my-8',
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: cn(
          'prose prose-brand max-w-none focus:outline-none focus:ring-0 min-h-[400px] outline-none border-none text-brand-primary-900',
          'prose-headings:text-brand-primary-900 prose-headings:font-bold prose-headings:tracking-tight',
          'prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl',
          'prose-p:text-brand-primary-900/80 prose-p:leading-relaxed prose-p:text-lg',
          'prose-strong:text-brand-primary-900 prose-strong:font-semibold',
          'prose-a:text-brand-primary-500 prose-a:underline prose-a:decoration-brand-primary-500/30 hover:prose-a:decoration-brand-primary-500 transition-all',
          'prose-blockquote:border-l-4 prose-blockquote:border-brand-primary-500 prose-blockquote:bg-brand-primary-500/5 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:italic prose-blockquote:text-brand-primary-900/60 prose-blockquote:my-8',
          'prose-ul:list-disc prose-ul:pl-6 prose-ul:my-6 prose-ul:marker:text-brand-primary-500',
          'prose-ol:list-decimal prose-ol:pl-6 prose-ol:my-6 prose-ol:marker:text-brand-primary-500',
          'prose-li:text-brand-primary-900/80 prose-li:my-3 prose-li:pl-2',
          'prose-code:text-brand-primary-600 prose-code:bg-brand-primary-500/10 prose-code:px-2 prose-code:py-0.5 prose-code:rounded-lg prose-code:before:content-none prose-code:after:content-none prose-code:font-mono prose-code:text-[0.9em]',
          'prose-pre:bg-brand-primary-500/5 prose-pre:border prose-pre:border-brand-primary-500/10 prose-pre:rounded-xl prose-pre:p-4 prose-pre:my-8 prose-pre:shadow-lg',
          'prose-img:rounded-2xl prose-img:shadow-xl prose-img:border prose-img:border-brand-primary-500/10 prose-img:my-10',
          'prose-hr:border-brand-primary-500/10 prose-hr:my-12 prose-hr:border-t-2',
        ),
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  return (
    <TooltipProvider>
      <div className="border border-brand-primary-500/10 rounded-xl overflow-hidden bg-white shadow-sm">
        <Toolbar editor={editor} />
        <div className="relative p-4 md:p-6 lg:p-8 max-w-4xl mx-auto bg-brand-primary-500/[0.02]">
          <EditorContent
            editor={editor}
            className="tiptap outline-none ring-0 focus:outline-none focus:ring-0 [&_.is-editor-empty]:before:content-[attr(data-placeholder)] [&_.is-editor-empty]:before:text-brand-primary-900/40 [&_.is-editor-empty]:before:float-left [&_.is-editor-empty]:before:h-0 [&_.is-editor-empty]:before:pointer-events-none [&_.is-editor-empty]:before:italic"
          />
        </div>
      </div>
    </TooltipProvider>
  );
}
