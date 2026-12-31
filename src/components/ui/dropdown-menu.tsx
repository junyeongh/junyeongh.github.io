import type { ComponentProps } from 'solid-js';

import { DropdownMenu as Kobalte } from '@kobalte/core/dropdown-menu';
import { omit } from 'solid-js';

export const DropdownMenu = Kobalte;
export const DropdownMenuTrigger = Kobalte.Trigger;
export const DropdownMenuRadioGroup = Kobalte.RadioGroup;

export function DropdownMenuContent(props: ComponentProps<typeof Kobalte.Content>) {
  const others = omit(props, 'class');
  return (
    <Kobalte.Content
      class={[
        'bg-surface ring-line data-expanded:animate-unfold data-closed:animate-fold rounded-xl shadow-lg ring-1 shadow-black/10 outline-none motion-reduce:animate-none',
        props.class,
      ]}
      {...others}
    />
  );
}

export function DropdownMenuRadioItem(props: ComponentProps<typeof Kobalte.RadioItem>) {
  const others = omit(props, 'class');
  return (
    <Kobalte.RadioItem
      class={[
        'text-ink-soft data-checked:text-accent data-highlighted:text-accent flex h-11 min-w-11 cursor-pointer items-center whitespace-nowrap select-none focus-visible:-outline-offset-3',
        props.class,
      ]}
      {...others}
    />
  );
}
