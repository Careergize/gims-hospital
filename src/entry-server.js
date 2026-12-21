// Vite compiles the same public page templates for Node and the browser.
// CSS imports are handled by Vite; no browser startup runs during server imports.
import { renderPublicPage } from './main.js';

export function renderPage(path, publicData = {}) {
  return renderPublicPage(path, publicData);
}
