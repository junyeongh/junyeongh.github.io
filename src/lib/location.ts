import { useRouterState } from '@tanstack/solid-router';

/** The page on screen, and the section its address asks for. */
export function usePage(): () => { path: string; hash: string } {
  // `location` already changes while the code of the next page loads.
  const location = useRouterState({ select: (state) => state.resolvedLocation ?? state.location });
  return () => ({
    path: location().pathname.replace(/\/$/, '') || '/',
    hash: location().hash,
  });
}
