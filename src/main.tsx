import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const hasPrerenderedMarkup =
  rootElement.hasChildNodes() &&
  !(
    rootElement.childNodes.length === 1 &&
    rootElement.firstChild?.nodeType === Node.COMMENT_NODE
  );

if (hasPrerenderedMarkup) {
  hydrateRoot(rootElement, <App />);
} else {
  createRoot(rootElement).render(<App />);
}
