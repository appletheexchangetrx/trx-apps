import { useRegisterSW } from 'virtual:pwa-register/react';

export function PwaUpdatePrompt() {
  const { needRefresh: [needRefresh], updateServiceWorker } = useRegisterSW();
  if (!needRefresh) return null;

  return (
    <div className="fixed inset-x-4 bottom-20 z-30 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
      <p className="text-sm font-medium">A new version is available.</p>
      <button className="btn-primary min-h-11" onClick={() => updateServiceWorker(true)}>Update</button>
    </div>
  );
}
