import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCategories } from '@/hooks/useCategories';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import {
  useCreateKnowledgeItem,
  useUpdateKnowledgeItem,
} from '@/hooks/useKnowledgeItems';
import type { KnowledgeItem, PublishState } from '@/models/knowledge';
import { X, Send, FileEdit } from 'lucide-react';
import { toast } from 'sonner';

interface KnowledgeEditorProps {
  item?: KnowledgeItem | null;
  onClose: () => void;
  onSaved: () => void;
}

function stripHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
}

export function KnowledgeEditor({ item, onClose, onSaved }: KnowledgeEditorProps) {
  const { user } = useCurrentUser();
  const { data: categories = [] } = useCategories();
  const createMutation = useCreateKnowledgeItem();
  const updateMutation = useUpdateKnowledgeItem();

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [bodyHtml, setBodyHtml] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [tagsText, setTagsText] = useState('');

  const isNew = !item;

  useEffect(() => {
    if (item) {
      setTitle(item.title);
      setSummary(item.summary);
      setBodyHtml(item.bodyHtml);
      setCategoryId(item.categoryId);
      setTagsText(item.tagsText);
    }
  }, [item]);

  const validate = (): boolean => {
    if (!title.trim()) {
      toast.error('タイトルを入力してください');
      return false;
    }
    if (!bodyHtml.trim()) {
      toast.error('本文を入力してください');
      return false;
    }
    return true;
  };

  const handleSave = async (publishState: PublishState) => {
    if (!validate()) return;

    const bodyPlain = stripHtml(bodyHtml);

    try {
      if (isNew) {
        await createMutation.mutateAsync({
          title,
          summary,
          bodyHtml,
          bodyPlain,
          categoryId,
          tagsText,
          authorEmail: user.email,
          authorName: user.displayName,
          targetDateTime: null,
          publishState,
        });
        toast.success(
          publishState === 'Published' ? '記事を公開しました' : '下書きを保存しました'
        );
      } else {
        await updateMutation.mutateAsync({
          id: item.id,
          title,
          summary,
          bodyHtml,
          bodyPlain,
          categoryId,
          tagsText,
          publishState,
          updatedByEmail: user.email,
        });
        toast.success('記事を更新しました');
      }
      onSaved();
    } catch {
      toast.error('保存に失敗しました');
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">
          {isNew ? '新規投稿' : '記事を編集'}
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">
            タイトル <span className="text-destructive">*</span>
          </Label>
          <Input
            id="title"
            placeholder="記事のタイトル"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="summary">要約</Label>
          <Textarea
            id="summary"
            placeholder="記事の要約（任意）"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={2}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">カテゴリ</Label>
          <Select
            value={categoryId ?? 'none'}
            onValueChange={(v) => setCategoryId(v === 'none' ? null : v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="カテゴリを選択" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">なし</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tags">タグ（カンマ区切り）</Label>
          <Input
            id="tags"
            placeholder="タグ1, タグ2, タグ3"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="body">
            本文 <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="body"
            placeholder="記事の本文（HTML可）"
            value={bodyHtml}
            onChange={(e) => setBodyHtml(e.target.value)}
            rows={12}
            className="font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground">
            HTMLタグを使用できます（h2, p, ul, ol, li など）
          </p>
        </div>

        <div className="flex gap-2 pt-4">
          <Button
            variant="outline"
            onClick={() => handleSave('Draft')}
            disabled={isPending}
          >
            <FileEdit className="h-4 w-4 mr-1" />
            下書き保存
          </Button>
          <Button
            onClick={() => handleSave('Published')}
            disabled={isPending}
          >
            <Send className="h-4 w-4 mr-1" />
            公開する
          </Button>
        </div>
      </div>
    </div>
  );
}
