import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'

import DashboardLayout from './layout/dashboard-layout';
import MainLayout from './layout';
import LoginPage from './pages/login-page';

const router = createBrowserRouter([
  {
    path: "/main",
    element: <DashboardLayout />
  },
  {
    path: "/auth",
    element: <MainLayout />,
    children: [
      {
        path: "login",
        element: <LoginPage />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
