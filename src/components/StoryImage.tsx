import {useState} from 'react';
import {BookOpen} from 'lucide-react';

interface StoryImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function StoryImage({src, alt, className = ''}: StoryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-amber-50 to-sky-50 text-slate-600 p-6 text-center ${className}`}
      >
        <BookOpen className="w-10 h-10 text-teal-600 mb-2" strokeWidth={1.75} />
        <p className="text-sm font-medium text-slate-700 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
