import { getSeverityColor, getSeverityLabel } from '../../utils/helpers';
import type { Severity } from '../../types';

interface BadgeProps {
  severity: Severity;
}

export function Badge({ severity }: BadgeProps) {
  return (
    <span className={`${getSeverityColor(severity)} text-white text-xs px-2 py-0.5 rounded-full`}>
      {getSeverityLabel(severity)}
    </span>
  );
}
