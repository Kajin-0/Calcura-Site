import { useEffect } from 'react';

// Same-page anchor links (including "/#features" while already on "/") scroll smoothly,
// respect prefers-reduced-motion, honour the sticky header via CSS scroll-margin, preserve the
// URL hash for browser history, and transfer keyboard focus to the destination section.

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function focusSection(target) {
  if (!target.hasAttribute('tabindex')) {
    target.setAttribute('tabindex', '-1');
  }
  target.focus({ preventScroll: true });
}

function scrollToSection(sectionId, { updateHistory = false, moveFocus = true } = {}) {
  const target = document.getElementById(sectionId);
  if (!target) return false;
  if (updateHistory) {
    const nextHash = `#${encodeURIComponent(sectionId)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(window.history.state, '', `${window.location.pathname}${window.location.search}${nextHash}`);
    }
  }
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (moveFocus) focusSection(target);
  return true;
}

function sectionIdFromAnchor(anchor) {
  if (anchor.hasAttribute('data-native-hash')) return '';
  const raw = anchor.getAttribute('href');
  if (!raw || raw === '#') return '';
  let url;
  try {
    url = new URL(raw, window.location.href);
  } catch {
    return '';
  }
  if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return '';
  const id = decodeURIComponent(url.hash.slice(1));
  return id && document.getElementById(id) ? id : '';
}

function onClick(event) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
  if (!anchor) return;
  const sectionId = sectionIdFromAnchor(anchor);
  if (!sectionId) return;
  event.preventDefault();
  scrollToSection(sectionId, { updateHistory: true, moveFocus: true });
}

export function useSamePageNavigation() {
  useEffect(() => {
    document.addEventListener('click', onClick);
    const onHashOrPop = () => {
      if (window.location.hash.length > 1) {
        const sectionId = decodeURIComponent(window.location.hash.slice(1));
        scrollToSection(sectionId, { updateHistory: false, moveFocus: true });
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);

    let frameId = 0;
    if (window.location.hash.length > 1) {
      const sectionId = decodeURIComponent(window.location.hash.slice(1));
      frameId = window.requestAnimationFrame(() => {
        scrollToSection(sectionId, { updateHistory: false, moveFocus: false });
      });
    }

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);
}
