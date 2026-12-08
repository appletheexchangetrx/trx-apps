import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export function NetworkBanner() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  if (online) return null;
  return <div className="flex items-center justify-center gap-2 bg-amber-100 px-3 py-2 text-xs font-medium text-amber-900"><WifiOff size={14} /> Offline — showing cached app shell</div>;
}
