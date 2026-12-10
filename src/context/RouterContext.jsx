import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RouterContext = createContext({
  path: '/',
  navigate: () => {},
});

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => {
    const p = window.location.pathname || '/';
    return p === '' ? '/' : p;
  });

  const navigate = useCallback((to) => {
    if (!to) return;
    if (to === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [path]);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/');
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

export function NavLink({ to, className = '', children, onClick, ...rest }) {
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
      {...rest}
    >
      {children}
    </a>
  );
}
