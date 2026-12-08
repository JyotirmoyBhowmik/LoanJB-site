import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import type { AppRoute } from './components/PolicyHeader.tsx';
import { POLICY_CONFIG } from './data/policyConfig.ts';

export function render(route: AppRoute): string {
  return renderToString(<App initialRoute={route} />);
}

export { POLICY_CONFIG };
