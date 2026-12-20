import { ViewTransition } from 'react';

// A template remounts on every navigation, so the old page can animate out and the new one in.
// Links tagged transitionTypes={['nav-home']} get the "settle back home" motion; the rest get a soft crossfade.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ 'nav-home': 'nav-home', default: 'page' }}
      exit={{ 'nav-home': 'nav-home', default: 'page' }}
      default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
