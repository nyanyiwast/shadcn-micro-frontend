import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'

// LOCAL IMPORTS
import LandingLayout from './layout';
import OnBoardingPage from './pages/onboarding-page';

// REMOTE IMPORTS
import LoginPage from 'layout_app/LoginPage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingLayout />,
        children: [
      {
        path: "",
        element: <OnBoardingPage />,
      },
    ],

  },
  {
    path: "/login",
    element: <LoginPage />
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
