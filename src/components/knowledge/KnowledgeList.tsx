import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { KnowledgeItem } from '@/models/knowledge';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';
import { FileText, Tag, User, Calendar, Eye, EyeOff, FileEdit } from 'lucide-react';

interface KnowledgeListProps {
  items: KnowledgeItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function PublishStateBadge({ state }: { state: KnowledgeItem['publishState'] }) {
  switch (state) {
    case 'Published':
      return (
        <Badge variant="default" className="bg-green-600">
          <Eye className="h-3 w-3 mr-1" />
          公開
        </Badge>
      );
    case 'Draft':
      return (
        <Badge variant="secondary">
          <FileEdit className="h-3 w-3 mr-1" />
          下書き
        </Badge>
      );
    case 'Hidden':
      return (
        <Badge variant="destructive">
          <EyeOff className="h-3 w-3 mr-1" />
          非公開
        </Badge>
      );
  }
}

export function KnowledgeList({ items, selectedId, onSelect }: KnowledgeListProps) {
  return (
    <div className="space-y-2 p-2">
      {items.map((item) => (
        <Card
          key={item.id}
          className={`cursor-pointer transition-colors hover:bg-accent ${
            selectedId === item.id ? 'ring-2 ring-primary' : ''
          }`}
          onClick={() => onSelect(item.id)}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  <h3 className="font-medium truncate">{item.title}</h3>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {item.summary || item.bodyPlain.slice(0, 100)}
                </p>

                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {item.categoryName && (
                    <span className="flex items-center gap-1">
                      <Badge variant="outline" className="text-xs">
                        {item.categoryName}
                      </Badge>
                    </span>
                  )}

                  {item.tagsText && (
                    <span className="flex items-center gap-1">
                      <Tag className="h-3 w-3" />
                      {item.tagsText.split(',').slice(0, 2).join(', ')}
                      {item.tagsText.split(',').length > 2 && '...'}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {item.authorName}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {format(item.postedAt, 'yyyy/MM/dd', { locale: ja })}
                  </span>
                </div>
              </div>

              <div className="flex-shrink-0">
                <PublishStateBadge state={item.publishState} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
