import { createShadowRoot, createStyleSheet } from '@/lib/components';
import {
  LANGUAGES,
  LANGUAGE_LABELS,
  getLanguage,
  localizeLinks,
  onLanguageChange,
  setLanguage,
  type Language,
} from '@/lib/i18n';
import linkStyles from '@/old/styles/link.css?inline';

import styles from './header.css?inline';

type NavItem = {
  href: string;
  label: string;
};

const NAV: readonly NavItem[] = [
  { href: '/old/', label: 'Home' },
  { href: '/old/about', label: 'About' },
  { href: '/old/experience', label: 'Experience' },
  { href: '/old/contact', label: 'Contact' },
  // A site of its own, so a full address: it gets the ↗ and no `?lang=`.
  { href: 'https://junyeongh.github.io/blog/', label: 'Blog' },
];

const LANGUAGE_CONTROL_LABEL = 'Display language';

const styleSheets = [createStyleSheet(linkStyles), createStyleSheet(styles)];

/**
 * <layout-header current="about"></layout-header>
 * `current` marks that page in the menu. On "home" the name is the page's <h1>;
 * the other pages have an <h1> of their own.
 */
export class LayoutHeader extends HTMLElement {
  #unsubscribe: (() => void) | null = null;

  connectedCallback() {
    const current = (this.getAttribute('current') ?? '').toLowerCase();
    const nameTag = current === 'home' ? 'h1' : 'p';

    const links = NAV.map(({ href, label }) => {
      const isCurrent = label.toLowerCase() === current;
      return `<a href="${href}"${isCurrent ? ' aria-current="page"' : ''}>${label}</a>`;
    }).join('');

    const languageButtons = LANGUAGES.map(
      (language) => `<button type="button" lang="${language}">${LANGUAGE_LABELS[language]}</button>`
    ).join('<span aria-hidden="true">/</span>');

    const shadowRoot = createShadowRoot(this);
    shadowRoot.adoptedStyleSheets = styleSheets;
    shadowRoot.innerHTML = `
      <div class="brand">
        <img class="avatar" src="https://github.com/junyeongh.png?size=128" alt="" width="48" height="48" />
        <${nameTag} class="name"><a href="/old/">Junyeong Heo</a></${nameTag}>
        <div class="languages" role="group" aria-label="${LANGUAGE_CONTROL_LABEL}">${languageButtons}</div>
      </div>
      <nav aria-label="Primary">${links}</nav>`;

    const buttons = [...shadowRoot.querySelectorAll('button')];
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => setLanguage(LANGUAGES[index]));
    });

    // The nav lives in this shadow root, so it needs localizing on its own.
    const localize = (language: Language) => {
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.lang === language));
      }
      localizeLinks(shadowRoot, language);
    };

    localize(getLanguage());
    this.#unsubscribe = onLanguageChange(localize);
  }

  disconnectedCallback() {
    this.#unsubscribe?.();
    this.#unsubscribe = null;
  }
}

if (!customElements.get('layout-header')) {
  customElements.define('layout-header', LayoutHeader);
}
