import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useCategories } from '@/hooks/useCategories';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import type { KnowledgeFilter, PublishState } from '@/models/knowledge';
import { Search, CalendarIcon, X } from 'lucide-react';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';

interface KnowledgeFiltersProps {
  filter: KnowledgeFilter;
  onFilterChange: (filter: KnowledgeFilter) => void;
}

export function KnowledgeFilters({ filter, onFilterChange }: KnowledgeFiltersProps) {
  const { data: categories = [] } = useCategories();
  const { isAdmin } = useCurrentUser();
  const [keyword, setKeyword] = useState(filter.keyword ?? '');

  const handleKeywordSearch = () => {
    onFilterChange({ ...filter, keyword: keyword || undefined });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleKeywordSearch();
    }
  };

  const handleCategoryChange = (value: string) => {
    onFilterChange({
      ...filter,
      categoryId: value === 'all' ? undefined : value,
    });
  };

  const handlePublishStateChange = (state: PublishState, checked: boolean) => {
    const currentStates = filter.publishStates ?? [];
    const newStates = checked
      ? [...currentStates, state]
      : currentStates.filter((s) => s !== state);
    onFilterChange({
      ...filter,
      publishStates: newStates.length > 0 ? newStates : undefined,
    });
  };

  const handleDateFromChange = (date: Date | undefined) => {
    onFilterChange({ ...filter, dateFrom: date ?? null });
  };

  const handleDateToChange = (date: Date | undefined) => {
    onFilterChange({ ...filter, dateTo: date ?? null });
  };

  const handleClearFilters = () => {
    setKeyword('');
    onFilterChange({});
  };

  const hasActiveFilters =
    filter.keyword ||
    filter.categoryId ||
    (filter.publishStates && filter.publishStates.length > 0) ||
    filter.dateFrom ||
    filter.dateTo;

  return (
    <div className="space-y-4 p-4">
      <div className="space-y-2">
        <Label>キーワード検索</Label>
        <div className="flex gap-2">
          <Input
            placeholder="タイトル、本文、タグ..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button size="icon" onClick={handleKeywordSearch}>
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label>カテゴリ</Label>
        <Select
          value={filter.categoryId ?? 'all'}
          onValueChange={handleCategoryChange}
        >
          <SelectTrigger>
            <SelectValue placeholder="すべて" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">すべて</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isAdmin && (
        <div className="space-y-2">
          <Label>公開状態</Label>
          <div className="space-y-2">
            {(['Published', 'Draft', 'Hidden'] as PublishState[]).map((state) => (
              <div key={state} className="flex items-center space-x-2">
                <Checkbox
                  id={`state-${state}`}
                  checked={filter.publishStates?.includes(state) ?? false}
                  onCheckedChange={(checked) =>
                    handlePublishStateChange(state, checked as boolean)
                  }
                />
                <label
                  htmlFor={`state-${state}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {state === 'Published' && '公開'}
                  {state === 'Draft' && '下書き'}
                  {state === 'Hidden' && '非公開'}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label>投稿日（開始）</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full justify-start text-left font-normal">
              <CalendarIcon className="mr-2 h-4 w-4" />
              {filter.dateFrom
                ? format(filter.dateFrom, 'yyyy/MM/dd', { locale: ja })
                : '日付を選択'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={filter.dateFrom ?? undefined}
              onSelect={handleDateFromChange}
              locale={ja}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="space-y-2">
        <Label>投稿日（終了）</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-full justify-start text-left font-normal">
              <CalendarIcon className="mr-2 h-4 w-4" />
              {filter.dateTo
                ? format(filter.dateTo, 'yyyy/MM/dd', { locale: ja })
                : '日付を選択'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={filter.dateTo ?? undefined}
              onSelect={handleDateToChange}
              locale={ja}
            />
          </PopoverContent>
        </Popover>
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" className="w-full" onClick={handleClearFilters}>
          <X className="h-4 w-4 mr-2" />
          フィルターをクリア
        </Button>
      )}
    </div>
  );
}
