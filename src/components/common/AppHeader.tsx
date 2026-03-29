import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { Plus, RefreshCw, Shield, User } from 'lucide-react';

interface AppHeaderProps {
  onNewPost: () => void;
  onRefresh: () => void;
}

export function AppHeader({ onNewPost, onRefresh }: AppHeaderProps) {
  const { user, isAdmin, toggleAdminMode } = useCurrentUser();

  return (
    <header className="h-14 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold">KnowledgeHub</h1>
          {isAdmin && (
            <Badge variant="destructive" className="text-xs">
              管理者モード
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onNewPost}>
            <Plus className="h-4 w-4 mr-1" />
            新規投稿
          </Button>

          <Button variant="ghost" size="icon" onClick={onRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>

          <Button
            variant={isAdmin ? 'default' : 'ghost'}
            size="icon"
            onClick={toggleAdminMode}
            title={isAdmin ? '一般モードに切替' : '管理者モードに切替'}
          >
            <Shield className="h-4 w-4" />
          </Button>

          <div className="flex items-center gap-2 ml-2 pl-2 border-l">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{user.displayName}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
