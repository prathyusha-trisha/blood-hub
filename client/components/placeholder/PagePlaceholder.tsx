import { AlertCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PagePlaceholderProps {
  title: string;
  description: string;
}

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-96 text-center px-4">
      <AlertCircle className="w-16 h-16 text-muted-foreground/50 mb-4" />
      <h2 className="text-2xl font-bold text-foreground mb-2">{title}</h2>
      <p className="text-muted-foreground mb-6 max-w-md">{description}</p>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md">
        <div className="flex items-start gap-3">
          <MessageCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-700">
            This page is ready to be built! Let me know what you'd like to add here and I'll implement it.
          </p>
        </div>
      </div>
    </div>
  );
}
