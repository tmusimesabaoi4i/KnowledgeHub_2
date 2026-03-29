import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  useCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from '@/hooks/useCategories';
import type { Category } from '@/models/category';
import { Plus, Edit, Trash2, FolderOpen } from 'lucide-react';
import { toast } from 'sonner';

export function CategoryManager() {
  const { data: categories = [], isLoading } = useCategories(true);
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [name, setName] = useState('');
  const [sortOrder, setSortOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [notes, setNotes] = useState('');

  const resetForm = () => {
    setName('');
    setSortOrder(categories.length + 1);
    setIsActive(true);
    setNotes('');
    setEditingCategory(null);
  };

  const openCreateDialog = () => {
    resetForm();
    setSortOrder(categories.length + 1);
    setDialogOpen(true);
  };

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    setName(category.name);
    setSortOrder(category.sortOrder);
    setIsActive(category.isActive);
    setNotes(category.notes ?? '');
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error('カテゴリ名を入力してください');
      return;
    }

    try {
      if (editingCategory) {
        await updateMutation.mutateAsync({
          id: editingCategory.id,
          name,
          sortOrder,
          isActive,
          notes: notes || null,
        });
        toast.success('カテゴリを更新しました');
      } else {
        await createMutation.mutateAsync({
          name,
          sortOrder,
          isActive,
          notes: notes || null,
        });
        toast.success('カテゴリを作成しました');
      }
      setDialogOpen(false);
      resetForm();
    } catch {
      toast.error('保存に失敗しました');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('このカテゴリを無効化しますか？')) return;

    try {
      await deleteMutation.mutateAsync(id);
      toast.success('カテゴリを無効化しました');
    } catch {
      toast.error('削除に失敗しました');
    }
  };

  if (isLoading) {
    return <div className="p-4">読み込み中...</div>;
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          <h2 className="text-lg font-semibold">カテゴリ管理</h2>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={openCreateDialog}>
              <Plus className="h-4 w-4 mr-1" />
              新規作成
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? 'カテゴリを編集' : '新規カテゴリ'}
              </DialogTitle>
              <DialogDescription>
                カテゴリの情報を入力してください。
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="catName">カテゴリ名</Label>
                <Input
                  id="catName"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="カテゴリ名"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="catOrder">並び順</Label>
                <Input
                  id="catOrder"
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="catActive"
                  checked={isActive}
                  onCheckedChange={(checked) => setIsActive(checked as boolean)}
                />
                <Label htmlFor="catActive">有効</Label>
              </div>
              <div className="space-y-2">
                <Label htmlFor="catNotes">備考</Label>
                <Input
                  id="catNotes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="備考（任意）"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                キャンセル
              </Button>
              <Button onClick={handleSave}>保存</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">順序</TableHead>
            <TableHead>名前</TableHead>
            <TableHead>状態</TableHead>
            <TableHead>備考</TableHead>
            <TableHead className="w-24">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((cat) => (
            <TableRow key={cat.id} className={!cat.isActive ? 'opacity-50' : ''}>
              <TableCell>{cat.sortOrder}</TableCell>
              <TableCell className="font-medium">{cat.name}</TableCell>
              <TableCell>{cat.isActive ? '有効' : '無効'}</TableCell>
              <TableCell className="text-muted-foreground">{cat.notes}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => openEditDialog(cat)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  {cat.isActive && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(cat.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
