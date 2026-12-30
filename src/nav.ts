import { createContext, useContext } from 'react';

export type Page = 'dashboard' | 'avatars' | 'avatar-edit' | 'images' | 'veo' | 'trends' | 'library' | 'gallery' | 'settings';
export interface Route { page: Page; id?: string }
export const NavCtx = createContext<{ route: Route; go: (page: Page, id?: string) => void }>({
  route: { page: 'dashboard' },
  go: () => {},
});
export const useNav = () => useContext(NavCtx);
