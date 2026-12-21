import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  center?: boolean;
}

export function SectionHeading({ eyebrow, title, description, action, center = false }: SectionHeadingProps) {
  return (
    <div
      className={`mb-8 pb-6 border-b border-border flex flex-col gap-5 ${action ? 'lg:flex-row lg:items-end lg:justify-between' : ''} ${center ? 'text-center' : ''}`}
    >
      <div className={center ? 'mx-auto max-w-3xl' : 'max-w-3xl'}>
        <p className={center ? 'section-kicker justify-center' : 'section-kicker'}>{eyebrow}</p>
        <h2 className="section-title mt-3">{title}</h2>
        {description && <p className={`section-desc mt-3 ${center ? 'mx-auto' : ''}`}>{description}</p>}
      </div>
      {action && <div className="shrink-0 self-start lg:self-auto">{action}</div>}
    </div>
  );
}
