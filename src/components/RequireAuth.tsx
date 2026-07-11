import { ReactNode, useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const getStoredUser = () => {
  try {
    return (
      localStorage.getItem('sundevil-user') ||
      sessionStorage.getItem('sundevil-user')
    );
  } catch {
    return null;
  }
};

interface Props {
  children: ReactNode;
}

const RequireAuth = ({ children }: Props) => {
  const location = useLocation();
  const [user, setUser] = useState<string | null>(() => getStoredUser());

  useEffect(() => {
    const sync = () => setUser(getStoredUser());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  if (!user) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  return <>{children}</>;
};

export default RequireAuth;