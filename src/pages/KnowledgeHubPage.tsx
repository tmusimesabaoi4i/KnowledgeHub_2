import { useState, useCallback } from 'react';
import { AppHeader } from '@/components/common/AppHeader';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingScreen } from '@/components/common/LoadingScreen';
import { KnowledgeFilters } from '@/components/knowledge/KnowledgeFilters';
import { KnowledgeList } from '@/components/knowledge/KnowledgeList';
import { KnowledgeDetail } from '@/components/knowledge/KnowledgeDetail';
import { KnowledgeEditor } from '@/components/knowledge/KnowledgeEditor';
import { CategoryManager } from '@/components/category/CategoryManager';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useKnowledgeItems, useKnowledgeItem } from '@/hooks/useKnowledgeItems';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import type { KnowledgeFilter } from '@/models/knowledge';
import { useQueryClient } from '@tanstack/react-query';

type RightPanelMode = 'detail' | 'edit' | 'new' | 'none';

export default function KnowledgeHubPage() {
  const queryClient = useQueryClient();
  const { isAdmin } = useCurrentUser();

  const [filter, setFilter] = useState<KnowledgeFilter>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rightPanelMode, setRightPanelMode] = useState<RightPanelMode>('none');
  const [activeTab, setActiveTab] = useState<'knowledge' | 'categories'>('knowledge');

  const {
    data: items = [],
    isLoading,
    isError,
    refetch,
  } = useKnowledgeItems(filter, isAdmin);

  const { data: selectedItem } = useKnowledgeItem(selectedId);

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
    setRightPanelMode('detail');
  }, []);

  const handleNewPost = useCallback(() => {
    setSelectedId(null);
    setRightPanelMode('new');
  }, []);

  const handleEdit = useCallback(() => {
    setRightPanelMode('edit');
  }, []);

  const handleCloseEditor = useCallback(() => {
    if (selectedId) {
      setRightPanelMode('detail');
    } else {
      setRightPanelMode('none');
    }
  }, [selectedId]);

  const handleSaved = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['knowledgeItems'] });
    setRightPanelMode('none');
    setSelectedId(null);
  }, [queryClient]);

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <div className="h-dvh flex flex-col">
      <AppHeader onNewPost={handleNewPost} onRefresh={handleRefresh} />

      <div className="flex-1 flex overflow-hidden">
        {/* 左ペイン: フィルター */}
        <aside className="w-72 border-r overflow-auto bg-muted/30">
          {isAdmin ? (
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
              <TabsList className="w-full rounded-none border-b">
                <TabsTrigger value="knowledge" className="flex-1">
                  フィルター
                </TabsTrigger>
                <TabsTrigger value="categories" className="flex-1">
                  カテゴリ
                </TabsTrigger>
              </TabsList>
              <TabsContent value="knowledge" className="m-0">
                <KnowledgeFilters filter={filter} onFilterChange={setFilter} />
              </TabsContent>
              <TabsContent value="categories" className="m-0">
                <CategoryManager />
              </TabsContent>
            </Tabs>
          ) : (
            <KnowledgeFilters filter={filter} onFilterChange={setFilter} />
          )}
        </aside>

        {/* 中央ペイン: 一覧 */}
        <main className="flex-1 overflow-auto border-r">
          {isLoading ? (
            <LoadingScreen message="記事を読み込み中..." />
          ) : isError ? (
            <ErrorState onRetry={handleRefresh} />
          ) : items.length === 0 ? (
            <EmptyState
              title="記事がありません"
              description="条件に一致する記事が見つかりませんでした。"
            />
          ) : (
            <KnowledgeList
              items={items}
              selectedId={selectedId}
              onSelect={handleSelect}
            />
          )}
        </main>

        {/* 右ペイン: 詳細 / 編集 / 新規 */}
        <aside className="w-[480px] overflow-auto bg-background">
          {rightPanelMode === 'none' && (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <p>記事を選択してください</p>
            </div>
          )}

          {rightPanelMode === 'detail' && selectedItem && (
            <KnowledgeDetail item={selectedItem} onEdit={handleEdit} />
          )}

          {rightPanelMode === 'edit' && selectedItem && (
            <KnowledgeEditor
              item={selectedItem}
              onClose={handleCloseEditor}
              onSaved={handleSaved}
            />
          )}

          {rightPanelMode === 'new' && (
            <KnowledgeEditor
              item={null}
              onClose={handleCloseEditor}
              onSaved={handleSaved}
            />
          )}
        </aside>
      </div>
    </div>
  );
}
