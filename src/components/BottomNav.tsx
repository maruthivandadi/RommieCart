import { Link, useLocation } from 'react-router-dom';

export function BottomNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  // Don't show nav on login page or deep pages if wanted (but let's show on most main tabs)
  if (currentPath === '/') return null;
  if (currentPath.startsWith('/category/')) return null;

  const tabs = [
    { name: 'Lists', path: '/home', icon: 'list_alt' },
    { name: 'Meals', path: '/meals', icon: 'restaurant' },
    { name: 'Rooms', path: '/rooms', icon: 'group' },
    { name: 'Profile', path: '/profile', icon: 'person' },
  ];

  return (
    <nav className="absolute bottom-0 left-0 w-full flex justify-around items-center pt-3 pb-8 bg-surface-container-lowest z-50 rounded-t-3xl border-t border-outline/10 shadow-[0_-4px_24px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const isActive = currentPath === tab.path;
        return (
          <Link
            key={tab.name}
            to={tab.path}
            className={`flex flex-col items-center justify-center transition-all active:scale-95 ${
              isActive ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <span
              className={`material-symbols-outlined ${isActive ? 'fill' : ''}`}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest mt-1">
              {tab.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
