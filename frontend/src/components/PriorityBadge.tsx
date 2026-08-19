import { Priority, PRIORITY_LABELS } from '@/lib/types';
import { SignalHigh, SignalLow, SignalMedium, AlertTriangle, Minus } from 'lucide-react';

const PRIORITY_STYLES: Record<Priority, { icon: React.ReactNode; color: string }> = {
  urgent: { icon: <AlertTriangle className="w-3.5 h-3.5" />, color: 'text-red-500' },
  high: { icon: <SignalHigh className="w-3.5 h-3.5" />, color: 'text-orange-500' },
  medium: { icon: <SignalMedium className="w-3.5 h-3.5" />, color: 'text-amber-500' },
  low: { icon: <SignalLow className="w-3.5 h-3.5" />, color: 'text-muted' },
  no_priority: { icon: <Minus className="w-3.5 h-3.5" />, color: 'text-muted' },
};

export default function PriorityBadge({ priority }: { priority: Priority }) {
  const style = PRIORITY_STYLES[priority] || PRIORITY_STYLES.no_priority;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${style.color}`}>
      {style.icon}
      {PRIORITY_LABELS[priority]}
    </span>
  );
}
