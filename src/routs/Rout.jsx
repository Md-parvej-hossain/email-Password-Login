import { createBrowserRouter } from 'react-router';
import Home from '../Componants/Home';
import MainLayou from '../mainLayout/MainLayou';
import About from '../Componants/About';
import Contact from '../Componants/Contact';
import Service from '../Componants/Service';
import Login from '../pages/Login';
import Register from '../pages/Register';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayou,
    errorElement: <h1>No Content This is Error</h1>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/about',
        Component: About,
      },
      {
        path: '/contact',
        Component: Contact,
      },
      {
        path: '/service',
        Component: Service,
      },
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/register',
        Component: Register,
      },
    ],
  },
]);
