import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter, Navigate, RouterProvider } from 'react-router'

import '../shared/setup'
import './order.css'
import { Toast } from 'yet-another-design-system'

import { CartScreen } from './screens/CartScreen'
import { CheckoutScreen } from './screens/CheckoutScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ItemScreen } from './screens/ItemScreen'
import { NotBuilt } from './screens/NotBuilt'
import { StoreScreen } from './screens/StoreScreen'
import { TrackingScreen } from './screens/TrackingScreen'
import { OrderShell } from './shell/OrderShell'
import { OrderProvider } from './state/OrderProvider'

// Hash routes, as in the other two apps: GitHub Pages has no server to send a
// deep path back to this page.
const router = createHashRouter([
  {
    element: <OrderShell />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: 'home', element: <HomeScreen /> },
      { path: 'store/:storeId', element: <StoreScreen /> },
      { path: 'item/:itemId', element: <ItemScreen /> },
      { path: 'cart', element: <CartScreen /> },
      { path: 'checkout', element: <CheckoutScreen /> },
      { path: 'orders/:orderId', element: <TrackingScreen /> },
      { path: 'soon/:screen', element: <NotBuilt /> },
      { path: '*', element: <NotBuilt /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toast.Provider>
      <OrderProvider>
        <RouterProvider router={router} />
      </OrderProvider>
    </Toast.Provider>
  </StrictMode>,
)
