import { createBrowserRouter } from 'react-router';
import { ComponentsPage } from './dev/ComponentsPage';

const devRoutes = import.meta.env.DEV
  ? [{ path: '/dev/components', element: <ComponentsPage /> }]
  : [];

export const router = createBrowserRouter([
  {
    path: '/',
    element: <div>Set Aside</div>,
  },
  ...devRoutes,
]);
