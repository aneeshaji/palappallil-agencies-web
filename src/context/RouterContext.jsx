import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const RouterContext = createContext({
  path: '/',
  navigate: () => {},
});

function normalizePath(input) {
  const raw = (input || '/').split('?')[0].split('#')[0] || '/';
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
  const trimmed = withSlash.replace(/\/+$/, '');
  return trimmed || '/';
}

function currentPath() {
  return normalizePath(window.location.pathname || '/');
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => currentPath());
  const pendingScrollRef = useRef(null); // 'top' | { y: number } | null

  const scrollToTopNow = useCallback((behavior = 'auto') => {
    // Robust across mobile browsers / scroll containers.
    window.scrollTo({ top: 0, left: 0, behavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const navigate = useCallback(
    (to) => {
      if (!to) return;
      const target = normalizePath(to);

      if (target === path) {
        scrollToTopNow('smooth');
        return;
      }

      window.history.pushState({ scrollY: window.scrollY }, '', to);
      pendingScrollRef.current = 'top';
      setPath(target);
      scrollToTopNow('auto');
    },
    [path, scrollToTopNow]
  );

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const onPopState = (event) => {
      const restoreY = event.state && typeof event.state.scrollY === 'number' ? event.state.scrollY : 0;
      pendingScrollRef.current = { y: restoreY };
      setPath(currentPath());
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Apply pending scroll after route renders. Delayed to survive the
  // AnimatePresence exit/enter transition (mobile browsers are sensitive here).
  useEffect(() => {
    const pending = pendingScrollRef.current;
    if (!pending) return undefined;

    let cancelled = false;
    const apply = () => {
      if (cancelled) return;
      if (pending === 'top') {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      } else {
        window.scrollTo({ top: pending.y, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = pending.y;
        document.body.scrollTop = pending.y;
      }
    };

    apply();
    const raf1 = window.requestAnimationFrame(() => {
      apply();
      window.requestAnimationFrame(apply);
    });
    const t1 = window.setTimeout(apply, 60);
    const t2 = window.setTimeout(() => {
      apply();
      pendingScrollRef.current = null;
    }, 380);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(raf1);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function NavLink({ to, className = '', children, onClick, 'aria-current': ariaCurrent, ...rest }) {
  const { path, navigate } = useRouter();
  const isActive = to === '/' ? path === '/' : path.startsWith(to);

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };

  return (
    <a
      href={to}
      className={`${className} ${isActive ? 'is-active' : ''}`.trim()}
      onClick={handleClick}
      aria-current={ariaCurrent ?? (isActive ? 'page' : undefined)}
      {...rest}
    >
      {children}
    </a>
  );
}
