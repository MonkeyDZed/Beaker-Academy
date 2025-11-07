/**
 * Routes Configuration
 * Centralized routing structure for the application
 */

import type { RouteObject } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { HomePage } from './pages/HomePage';
import { VolumeWorldsPage } from './pages/VolumeWorldsPage';
import { VolumeWorldLevelsPage } from './pages/VolumeWorldLevelsPage';
import { VolumeLevelPage } from './pages/VolumeLevelPage';

/**
 * Application Routes
 *
 * Structure:
 * - Root layout with persistent header and page transitions
 * - / → Home page with ModuleSelector
 * - /volume → Volume module worlds selection
 * - /volume/world/:worldId/level/:levelId → Individual level gameplay
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/volume',
        children: [
          {
            index: true,
            element: <VolumeWorldsPage />,
          },
          {
            path: 'worlds',
            element: <VolumeWorldsPage />,
          },
          {
            path: 'world/:worldId',
            element: <VolumeWorldLevelsPage />,
          },
          {
            path: 'world/:worldId/level/:levelId',
            element: <VolumeLevelPage />,
          },
        ],
      },
      // Future module routes
      // {
      //   path: '/geometry',
      //   element: <GeometryPage />,
      // },
      // {
      //   path: '/fractions',
      //   element: <FractionsPage />,
      // },
      {
        path: '*',
        element: <HomePage />,
      },
    ],
  },
];

export default routes;
