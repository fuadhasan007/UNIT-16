import React from 'react';
import { GradeId } from '../data/catalog';

interface GradeBadgeProps {
  grade: GradeId;
  className?: string;
}

export const GradeBadge: React.FC<GradeBadgeProps> = ({ grade, className = '' }) => {
  const styleClass =
    grade === 'Sealed'
      ? 'border-[#FF4D00] text-[#FF4D00] bg-[#FF4D00]/10'
      : grade === 'Grade A+'
      ? 'border-[#F5F5F7]/45 text-[#F5F5F7] bg-[#F5F5F7]/[0.05]'
      : 'border-[#6E6E73] text-[#AEAEB2] bg-transparent';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-mono-tab font-medium tracking-wide whitespace-nowrap shrink-0 ${styleClass} ${className}`}
    >
      {grade}
    </span>
  );
};
