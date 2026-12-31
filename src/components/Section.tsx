import type { ParentProps } from 'solid-js';

export function Section(props: ParentProps<{ title: string; id?: string }>) {
  return (
    <section id={props.id} class="mt-16">
      <h2 class="font-heading text-title mb-4 font-bold">{props.title}</h2>
      {props.children}
    </section>
  );
}
