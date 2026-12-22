import { useState } from 'react'
import { createHashRouter, Navigate, RouterProvider } from 'react-router'

import { Toast } from 'yet-another-design-system'

import { AccountScreen } from './screens/AccountScreen'
import { CartScreen } from './screens/CartScreen'
import { CheckoutScreen } from './screens/CheckoutScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ItemScreen } from './screens/ItemScreen'
import { NotBuilt } from './screens/NotBuilt'
import { OrdersScreen } from './screens/OrdersScreen'
import { RateScreen } from './screens/RateScreen'
import { ReceiptScreen } from './screens/ReceiptScreen'
import { StoreScreen } from './screens/StoreScreen'
import { TrackingScreen } from './screens/TrackingScreen'
import { OrderShell } from './shell/OrderShell'
import { OrderProvider } from './state/OrderProvider'

// Hash routes, as in the other two apps: GitHub Pages has no server to send a
// deep path back to this page.
const createRouter = () =>
  createHashRouter([
    {
      element: <OrderShell />,
      children: [
        { index: true, element: <Navigate to="/home" replace /> },
        { path: 'home', element: <HomeScreen /> },
        { path: 'store/:storeId', element: <StoreScreen /> },
        { path: 'item/:itemId', element: <ItemScreen /> },
        { path: 'account', element: <AccountScreen /> },
        { path: 'cart', element: <CartScreen /> },
        { path: 'checkout', element: <CheckoutScreen /> },
        { path: 'orders', element: <OrdersScreen /> },
        { path: 'orders/:orderId', element: <TrackingScreen /> },
        { path: 'orders/:orderId/receipt', element: <ReceiptScreen /> },
        { path: 'orders/:orderId/rate', element: <RateScreen /> },
        { path: 'soon/:screen', element: <NotBuilt /> },
        { path: '*', element: <NotBuilt /> },
      ],
    },
  ])

export function App() {
  // Made when the app is, not when the file loads: around a drawn phone this page has no routes.
  const [router] = useState(createRouter)
  return (
    <Toast.Provider>
      <OrderProvider>
        <RouterProvider router={router} />
      </OrderProvider>
    </Toast.Provider>
  )
}
