import { createShadowRoot, createStyleSheet } from '@/lib/components';
import linkStyles from '@/old/styles/link.css?inline';

import styles from './footer.css?inline';

const styleSheets = [createStyleSheet(linkStyles), createStyleSheet(styles)];

export class LayoutFooter extends HTMLElement {
  connectedCallback() {
    const shadowRoot = createShadowRoot(this);
    shadowRoot.adoptedStyleSheets = styleSheets;
    shadowRoot.innerHTML = `
      <a href="mailto:yeong.heo@outlook.com">yeong.heo@outlook.com</a>
      <span>&copy; ${new Date().getFullYear()} Junyeong Heo</span>`;
  }
}

if (!customElements.get('layout-footer')) {
  customElements.define('layout-footer', LayoutFooter);
}
