import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

type RouterContextValue = {
  path: string;
  search: string;
  params: Record<string, string>;
  navigate: (to: string) => void;
};

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  search: '',
  params: {},
  navigate: () => {},
});

function matchRoute(pattern: string, pathname: string): Record<string, string> | null {
  const patternParts = pattern.split('/');
  const pathParts = pathname.split('/');

  if (patternParts.length !== pathParts.length) return null;

  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(':')) {
      params[patternParts[i].slice(1)] = pathParts[i];
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}

export function Router({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState({
    path: window.location.pathname,
    search: window.location.search,
  });

  useEffect(() => {
    const onPop = () =>
      setLocation({ path: window.location.pathname, search: window.location.search });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Scroll to top whenever the path changes
  useEffect(() => {
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
  }, [location.path]);

  const navigate = useCallback((to: string) => {
    const [path, search = ''] = to.split('?');
    window.history.pushState(null, '', search ? `${path}?${search}` : path);
    setLocation({ path, search: search ? `?${search}` : '' });
    
    // Scroll to top on navigation with multiple methods for better browser compatibility
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
  }, []);

  return (
    <RouterContext.Provider value={{ path: location.path, search: location.search, params: {}, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useNavigate() {
  return useContext(RouterContext).navigate;
}

export function useSearchParams(): URLSearchParams {
  const { search } = useContext(RouterContext);
  return new URLSearchParams(search);
}

interface RouteProps {
  path: string;
  element: ReactNode;
}

export function Route({ path: pattern, element }: RouteProps) {
  const { path } = useContext(RouterContext);

  if (!pattern.includes(':')) {
    return path === pattern ? <>{element}</> : null;
  }

  const params = matchRoute(pattern, path);
  if (!params) return null;

  return (
    <RouterContext.Provider value={{ path, search: '', params, navigate: useContext(RouterContext).navigate }}>
      {element}
    </RouterContext.Provider>
  );
}

export function useParams<T = Record<string, string>>(): T {
  return useContext(RouterContext).params as T;
}
