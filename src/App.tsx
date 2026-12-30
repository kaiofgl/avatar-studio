import { useState } from 'react';
import { BookMarked, Image as ImageIcon, LayoutDashboard, Settings as Cog, Users, Video, GalleryHorizontalEnd, TrendingUp } from 'lucide-react';
import { NavCtx, type Page, type Route } from './nav';
import { Toaster } from './components/ui';
import Dashboard from './pages/Dashboard';
import Avatars from './pages/Avatars';
import AvatarEditor from './pages/AvatarEditor';
import ImageStudio from './pages/ImageStudio';
import VeoStudio from './pages/VeoStudio';
import Library from './pages/Library';
import Gallery from './pages/Gallery';
import Settings from './pages/Settings';
import Trends from './pages/Trends';
import { isElectron } from './lib/platform';

const NAV: { page: Page; label: string; icon: JSX.Element }[] = [
  { page: 'dashboard', label: 'Painel', icon: <LayoutDashboard size={17} /> },
  { page: 'avatars', label: 'Avatares', icon: <Users size={17} /> },
  { page: 'images', label: 'Estúdio Nano Banana', icon: <ImageIcon size={17} /> },
  { page: 'veo', label: 'Estúdio VEO', icon: <Video size={17} /> },
  { page: 'trends', label: 'Trends virais', icon: <TrendingUp size={17} /> },
];
const NAV2: typeof NAV = [
  { page: 'library', label: 'Biblioteca de prompts', icon: <BookMarked size={17} /> },
  { page: 'gallery', label: 'Galeria', icon: <GalleryHorizontalEnd size={17} /> },
  { page: 'settings', label: 'Configurações', icon: <Cog size={17} /> },
];

export default function App() {
  const [route, setRoute] = useState<Route>({ page: 'dashboard' });
  const go = (page: Page, id?: string) => setRoute({ page, id });
  const active = route.page === 'avatar-edit' ? 'avatars' : route.page;

  const item = (n: (typeof NAV)[number]) => (
    <button key={n.page} className={`nav-item ${active === n.page ? 'active' : ''}`} onClick={() => go(n.page)}>
      {n.icon} {n.label}
    </button>
  );

  return (
    <NavCtx.Provider value={{ route, go }}>
      <div className="app">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">AV</div>
            <div>
              <div className="brand-name">Avatar Studio</div>
              <div className="brand-sub">VEO · Nano Banana</div>
            </div>
          </div>
          {NAV.map(item)}
          <div className="nav-sep" />
          {NAV2.map(item)}
          <div className="sidebar-foot">v0.1 · {isElectron() ? 'Desktop' : 'Web'}</div>
        </aside>
        <main className="main" key={route.page + (route.id ?? '')}>
          {route.page === 'dashboard' && <Dashboard />}
          {route.page === 'avatars' && <Avatars />}
          {route.page === 'avatar-edit' && <AvatarEditor id={route.id} />}
          {route.page === 'images' && <ImageStudio avatarId={route.id} />}
          {route.page === 'veo' && <VeoStudio avatarId={route.id} />}
          {route.page === 'trends' && <Trends />}
          {route.page === 'library' && <Library />}
          {route.page === 'gallery' && <Gallery />}
          {route.page === 'settings' && <Settings />}
        </main>
        <Toaster />
      </div>
    </NavCtx.Provider>
  );
}
