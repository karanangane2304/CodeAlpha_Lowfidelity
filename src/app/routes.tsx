import { createBrowserRouter } from 'react-router';
import Home from './pages/Home';
import ServiceList from './pages/ServiceList';
import ProviderDetail from './pages/ProviderDetail';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/services/:category',
    Component: ServiceList,
  },
  {
    path: '/provider/:id',
    Component: ProviderDetail,
  },
]);
