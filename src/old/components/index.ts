import '@/components/content/recent-posts';
import './layout/header';
import './layout/footer';
import { applyLanguage, getLanguage, localizeLinks, onLanguageChange } from '@/lib/i18n';

const language = getLanguage();
applyLanguage(language);
localizeLinks(document, language);
onLanguageChange((next) => localizeLinks(document, next));
