import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location?.pathname?.split('/')?.filter((x) => x) || [];

  // Don't show breadcrumbs on the main dashboard root
  if (pathnames.length <= 1) return null;

  return (
    <nav className="flex items-center text-sm font-medium mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        <li>
          <Link
            to="/dashboard"
            className="text-surface-400 hover:text-surface-600 dark:text-surface-500 dark:hover:text-surface-300 transition-colors"
          >
            <Home className="w-4 h-4" />
          </Link>
        </li>
        {pathnames.map((name, index) => {
          // Skip the first "dashboard" segment if we want shorter breadcrumbs
          if (index === 0 && name === 'dashboard') return null;

          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          
          // Capitalize first letter and handle dashes
          const displayName = name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

          return (
            <li key={name} className="flex items-center space-x-2">
              <ChevronRight className="w-4 h-4 text-surface-300 dark:text-surface-600" />
              {isLast ? (
                <span className="text-surface-900 dark:text-surface-100" aria-current="page">
                  {displayName}
                </span>
              ) : (
                <Link
                  to={routeTo}
                  className="text-surface-500 hover:text-surface-900 dark:text-surface-400 dark:hover:text-surface-200 transition-colors"
                >
                  {displayName}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
