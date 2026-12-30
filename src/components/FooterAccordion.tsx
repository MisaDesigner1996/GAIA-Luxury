import { ReactNode, useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FooterAccordionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  headingClassName?: string;
  bodyClassName?: string;
  borderClassName?: string;
  iconClassName?: string;
  /** Desktop horizontal alignment helper (only affects md+ static layout) */
  desktopAlign?: 'left' | 'center';
}

export function FooterAccordion({
  title,
  children,
  defaultOpen = false,
  className = '',
  headingClassName = 'text-[11px] font-semibold tracking-[0.04em] text-[#141414]',
  bodyClassName = 'mt-4',
  borderClassName = 'border-b border-[#e5e1d8]',
  iconClassName = 'text-[#141414]',
  desktopAlign = 'left',
}: FooterAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();
  const headingId = useId();

  return (
    <div className={`${borderClassName} md:border-b-0 ${className}`}>
      {/* Mobile accordion trigger with crisp + / - icons and >= 52px touch target */}
      <button
        id={headingId}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3.5 text-left transition-colors active:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#8c6a2e] md:hidden"
      >
        <span className={headingClassName}>{title}</span>
        <span
          className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${iconClassName}`}
          aria-hidden="true"
        >
          <Plus
            className={`absolute h-4 w-4 transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none ${
              isOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
            strokeWidth={1.85}
          />
          <Minus
            className={`absolute h-4 w-4 transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none ${
              isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
            }`}
            strokeWidth={1.85}
          />
        </span>
      </button>

      {/* Desktop static heading */}
      <h3
        className={`hidden md:block ${headingClassName} ${
          desktopAlign === 'center' ? 'md:text-center' : 'md:text-left'
        }`}
      >
        {title}
      </h3>

      {/* Animated collapsible container on mobile, always expanded on md+ */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={headingId}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none md:visible md:block md:grid-rows-none md:opacity-100 ${
          isOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden md:overflow-visible">
          <div
            className={`pb-5 pt-1 text-left md:pb-0 md:pt-0 ${bodyClassName} ${
              desktopAlign === 'center' ? 'md:text-center' : ''
            }`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

