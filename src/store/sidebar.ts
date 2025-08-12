import { create } from 'zustand';

interface SidebarState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
}

/**
 * The sidebar store is used to manage the state of the sidebar.
 * It exposes a toggleSidebar function that can be used to toggle the sidebar.
 * The sidebar is initially closed.
 */
export const useSidebarStore = create<SidebarState>((set) => ({
  /**
   * The state of the sidebar.
   * If true, the sidebar is open.
   * If false, the sidebar is closed.
   */
  sidebarOpen: false,
  /**
   * Toggles the sidebar.
   * If the sidebar is open, it will be closed.
   * If the sidebar is closed, it will be opened.
   */
  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),
}));
