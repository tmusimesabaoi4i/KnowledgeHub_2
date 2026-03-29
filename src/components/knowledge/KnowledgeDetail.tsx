import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useHideKnowledgeItem, usePublishKnowledgeItem } from '@/hooks/useKnowledgeItems';
import type { KnowledgeItem } from '@/models/knowledge';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import {
  Edit,
  EyeOff,
  Eye,
  Tag,
  User,
  Calendar,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';

interface KnowledgeDetailProps {
  item: KnowledgeItem;
  onEdit: () => void;
}

export function KnowledgeDetail({ item, onEdit }: KnowledgeDetailProps) {
  const { user, isAdmin } = useCurrentUser();
  const [hideDialogOpen, setHideDialogOpen] = useState(false);
  const [hideReason, setHideReason] = useState('');

  const hideMutation = useHideKnowledgeItem();
  const publishMutation = usePublishKnowledgeItem();

  const canEdit = isAdmin || item.authorEmail === user.email;
  const canHide = canEdit && item.publishState !== 'Hidden';
  const canPublish = isAdmin && item.publishState === 'Hidden';

  const handleHide = async () => {
    if (!hideReason.trim()) {
      toast.error('非公開理由を入力してください');
      return;
    }
    try {
      await hideMutation.mutateAsync({
        id: item.id,
        reason: hideReason,
        updatedByEmail: user.email,
      });
      toast.success('記事を非公開にしました');
      setHideDialogOpen(false);
      setHideReason('');
    } catch {
      toast.error('非公開処理に失敗しました');
    }
  };

  const handlePublish = async () => {
    try {
      await publishMutation.mutateAsync({
        id: item.id,
        updatedByEmail: user.email,
      });
      toast.success('記事を再公開しました');
    } catch {
      toast.error('再公開処理に失敗しました');
    }
  };

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-2xl font-bold">{item.title}</h2>
          <div className="flex gap-2 flex-shrink-0">
            {canEdit && (
              <Button variant="outline" size="sm" onClick={onEdit}>
                <Edit className="h-4 w-4 mr-1" />
                編集
              </Button>
            )}
            {canHide && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setHideDialogOpen(true)}
              >
                <EyeOff className="h-4 w-4 mr-1" />
                非公開
              </Button>
            )}
            {canPublish && (
              <Button variant="default" size="sm" onClick={handlePublish}>
                <Eye className="h-4 w-4 mr-1" />
                再公開
              </Button>
            )}
          </div>
        </div>

        {item.publishState === 'Hidden' && item.hiddenReason && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-destructive">非公開理由</p>
                <p className="text-sm text-muted-foreground">{item.hiddenReason}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {item.categoryName && (
            <Badge variant="secondary">{item.categoryName}</Badge>
          )}
          {item.tagsText &&
            item.tagsText.split(',').map((tag) => (
              <Badge key={tag.trim()} variant="outline">
                <Tag className="h-3 w-3 mr-1" />
                {tag.trim()}
              </Badge>
            ))}
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-4 w-4" />
            {item.authorName}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {format(item.postedAt, 'yyyy/MM/dd HH:mm', { locale: ja })}
          </span>
          {item.updatedAt && (
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              更新: {format(item.updatedAt, 'yyyy/MM/dd HH:mm', { locale: ja })}
            </span>
          )}
        </div>

        {item.summary && (
          <>
            <Separator />
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm font-medium mb-1">要約</p>
              <p className="text-muted-foreground">{item.summary}</p>
            </div>
          </>
        )}

        <Separator />

        <div
          className="prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: item.bodyHtml }}
        />
      </div>

      <Dialog open={hideDialogOpen} onOpenChange={setHideDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>記事を非公開にする</DialogTitle>
            <DialogDescription>
              この記事を非公開にします。非公開理由を入力してください。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="hideReason">非公開理由</Label>
            <Textarea
              id="hideReason"
              placeholder="非公開にする理由を入力..."
              value={hideReason}
              onChange={(e) => setHideReason(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setHideDialogOpen(false)}>
              キャンセル
            </Button>
            <Button variant="destructive" onClick={handleHide}>
              非公開にする
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
