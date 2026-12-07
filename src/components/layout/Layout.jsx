import { Header } from './Header';
import { Footer } from './Footer';
import { Outlet } from 'react-router-dom';
import { cn } from '../../utils/helpers';

export function Layout({ className = '' }) {
  return (
    <div className={cn('min-h-screen flex flex-col', className)}>
      <Header />
      <main className="flex-1 pt-16 lg:pt-20" id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
