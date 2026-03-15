import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AppProvider } from './context/AppContext';

export default function App() {
  // Allow dark mode toggle
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}