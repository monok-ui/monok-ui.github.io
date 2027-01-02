import { useEffect, useRef, useState } from 'react';
import { Button } from '@monok-ui/liquid-glass/react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
}

export function CopyButton({ text }: CopyButtonProps) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = () => {
    void navigator.clipboard.writeText(text).then(() => {
      setDone(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setDone(false), 1200);
    });
  };

  return (
    <Button
      size="sm"
      icon={done ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      onClick={handleCopy}
    >
      {done ? 'Copied' : 'Copy'}
    </Button>
  );
}
