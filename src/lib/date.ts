import type { Lang } from '@/data/content';

const months = {
  uk: ['січ', 'лют', 'бер', 'квіт', 'трав', 'черв', 'лип', 'серп', 'вер', 'жовт', 'лист', 'груд'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

// Parsed by hand so server and client render the same string regardless of timezone.
export function formatDate(dateStr: string, lang: Lang) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${d} ${months[lang][m - 1]} ${y}`;
}
