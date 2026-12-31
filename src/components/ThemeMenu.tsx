import { localStorageManager, useColorMode, type ConfigColorMode } from '@kobalte/core/color-mode';
import { Monitor, Moon, Sun } from '@lucide/solid';
import { createSignal, For, onSettled } from 'solid-js';

import type { Localized } from '@/types';
import { useLanguage } from '@/lib/language';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const MODES = [
  { mode: 'system', Icon: Monitor, name: { en: 'System', ko: '시스템' } },
  { mode: 'light', Icon: Sun, name: { en: 'Light', ko: '밝게' } },
  { mode: 'dark', Icon: Moon, name: { en: 'Night', ko: '어둡게' } },
] as const satisfies readonly { mode: ConfigColorMode; Icon: unknown; name: Localized }[];

/** Long enough to cut a corner on the way to the list. */
const CLOSE_DELAY = 250;
/** Keeps the list shut when the pointer only passes over the button. */
const OPEN_DELAY = 100;

/** Shows the theme in use, and expands downward into the three to choose from. */
export function ThemeMenu() {
  const language = useLanguage();
  const { setColorMode } = useColorMode();
  // `useColorMode` only tells light from dark, not whether that follows the system.
  const [mode, setMode] = createSignal<ConfigColorMode>('system');
  const [isOpen, setOpen] = createSignal(false);
  // A modal list takes the pointer away from the rest of the page, which would count as leaving the button.
  const [isModal, setModal] = createSignal(true);
  const current = () => MODES.find((option) => option.mode === mode()) ?? MODES[0];

  let button!: HTMLButtonElement;
  let list!: HTMLDivElement;
  let pending: ReturnType<typeof setTimeout> | undefined;
  let isMousePress = false;

  const close = () => {
    // Pointing at an option focuses it, and Kobalte only gives the focus back when the list is modal.
    if (!isModal() && list.contains(document.activeElement)) {
      button.focus();
    }
    setOpen(false);
  };

  const changeOpen = (next: boolean) => {
    // Hovering has already opened the list, so a click on the button would close it.
    if (!next && isMousePress) {
      return;
    }
    clearTimeout(pending);
    if (!next) {
      close();
      return;
    }
    setModal(!isMousePress);
    setOpen(true);
  };

  const choose = (chosen: string) => {
    setColorMode(chosen as ConfigColorMode);
    setMode(chosen as ConfigColorMode);
  };

  onSettled(() => {
    setMode(localStorageManager.get('system') ?? 'system');
    return () => clearTimeout(pending);
  });

  return (
    <div
      class="relative z-20 ml-1"
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') {
          return;
        }
        clearTimeout(pending);
        pending = setTimeout(() => {
          if (!isOpen()) {
            setModal(false);
            setOpen(true);
          }
        }, OPEN_DELAY);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') {
          return;
        }
        clearTimeout(pending);
        if (!isModal()) {
          pending = setTimeout(close, CLOSE_DELAY);
        }
      }}
    >
      <DropdownMenu open={isOpen()} onOpenChange={changeOpen} modal={isModal()} placement="bottom-end" gutter={0}>
        <DropdownMenuTrigger
          ref={button}
          aria-label={`${language() === 'ko' ? '화면 모드' : 'Theme'}: ${current().name[language()]}`}
          class="hover:text-accent text-ink-soft data-expanded:text-accent grid size-11 cursor-pointer place-items-center"
          onPointerDown={(event: PointerEvent) => {
            isMousePress = event.pointerType === 'mouse';
            queueMicrotask(() => (isMousePress = false));
          }}
        >
          <For each={MODES}>
            {(option) => (
              <option.Icon
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                class={option.mode === mode() ? '' : 'hidden'}
              />
            )}
          </For>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          ref={list}
          onOpenAutoFocus={() => list.querySelector<HTMLElement>('[data-checked]')?.focus()}
        >
          <DropdownMenuRadioGroup value={mode()} onChange={choose}>
            <For each={MODES}>
              {(option) => (
                <DropdownMenuRadioItem value={option.mode} closeOnSelect class="group">
                  <span class="text-small mr-auto pl-4 underline-offset-[0.4em] group-data-checked:underline">
                    {option.name[language()]}
                  </span>
                  <span class="grid size-11 shrink-0 place-items-center">
                    <option.Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </DropdownMenuRadioItem>
              )}
            </For>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
