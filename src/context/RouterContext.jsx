import { createContext, useCallback, useContext, useEffect, useState } from 'react';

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

  const navigate = useCallback(
    (to) => {
      if (!to) return;
      const target = normalizePath(to);

      if (target === path) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      window.history.pushState({ scrollY: window.scrollY }, '', to);
      setPath(target);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [path]
  );

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const onPopState = (event) => {
      const restoreY = event.state && typeof event.state.scrollY === 'number' ? event.state.scrollY : 0;
      setPath(currentPath());

      // Wait for the route transition (AnimatePresence) to mount the previous
      // page before restoring the saved scroll offset.
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            window.scrollTo({ top: restoreY, behavior: 'auto' });
          }, 60);
        });
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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
