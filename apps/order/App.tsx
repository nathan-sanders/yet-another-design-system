import { useState } from 'react'
import { createHashRouter, Navigate, RouterProvider } from 'react-router'

import { Toast } from 'yet-another-design-system'

import { AccountScreen } from './screens/AccountScreen'
import { AddressesScreen } from './screens/AddressesScreen'
import { CartScreen } from './screens/CartScreen'
import { CategoryScreen } from './screens/CategoryScreen'
import { CheckoutScreen } from './screens/CheckoutScreen'
import { HelpScreen } from './screens/HelpScreen'
import { HomeScreen } from './screens/HomeScreen'
import { IssueScreen } from './screens/IssueScreen'
import { ItemScreen } from './screens/ItemScreen'
import { LockScreen } from './screens/LockScreen'
import { NotFound } from './screens/NotFound'
import {
  AskNotificationsScreen,
  CodeScreen,
  LocationScreen,
  PhoneScreen,
  PreferencesScreen,
  WelcomeScreen,
} from './screens/OnboardingScreens'
import { OrdersScreen } from './screens/OrdersScreen'
import { NotificationsScreen } from './screens/NotificationsScreen'
import { PassScreen } from './screens/PassScreen'
import { PickupScreen } from './screens/PickupScreen'
import { RateScreen } from './screens/RateScreen'
import { ReceiptScreen } from './screens/ReceiptScreen'
import { RefundedScreen, RefundScreen } from './screens/RefundScreen'
import { SavingsScreen } from './screens/SavingsScreen'
import { SearchScreen } from './screens/SearchScreen'
import { StoreScreen } from './screens/StoreScreen'
import { TrackingScreen } from './screens/TrackingScreen'
import { YakScreen } from './screens/YakScreen'
import { OrderShell } from './shell/OrderShell'
import { OrderProvider } from './state/OrderProvider'
import { YakProvider } from './yak/YakProvider'

// Hash routes, as in the other two apps: GitHub Pages has no server to send a
// deep path back to this page.
const createRouter = () =>
  createHashRouter([
    {
      element: <OrderShell />,
      children: [
        { index: true, element: <Navigate to="/home" replace /> },
        { path: 'welcome', element: <WelcomeScreen /> },
        { path: 'welcome/phone', element: <PhoneScreen /> },
        { path: 'welcome/code', element: <CodeScreen /> },
        { path: 'welcome/location', element: <LocationScreen /> },
        { path: 'welcome/preferences', element: <PreferencesScreen /> },
        { path: 'welcome/notifications', element: <AskNotificationsScreen /> },
        { path: 'home', element: <HomeScreen /> },
        { path: 'category/:category', element: <CategoryScreen /> },
        { path: 'addresses', element: <AddressesScreen /> },
        { path: 'notifications', element: <NotificationsScreen /> },
        { path: 'yet-pass', element: <PassScreen /> },
        { path: 'yet-pass/savings', element: <SavingsScreen /> },
        { path: 'pickup', element: <PickupScreen /> },
        { path: 'search', element: <SearchScreen /> },
        { path: 'store/:storeId', element: <StoreScreen /> },
        { path: 'item/:itemId', element: <ItemScreen /> },
        { path: 'account', element: <AccountScreen /> },
        { path: 'cart', element: <CartScreen /> },
        { path: 'checkout', element: <CheckoutScreen /> },
        { path: 'orders', element: <OrdersScreen /> },
        { path: 'orders/:orderId', element: <TrackingScreen /> },
        { path: 'orders/:orderId/lock-screen', element: <LockScreen /> },
        { path: 'orders/:orderId/receipt', element: <ReceiptScreen /> },
        { path: 'orders/:orderId/rate', element: <RateScreen /> },
        { path: 'orders/:orderId/issue', element: <IssueScreen /> },
        { path: 'orders/:orderId/refund', element: <RefundScreen /> },
        { path: 'orders/:orderId/refunded', element: <RefundedScreen /> },
        { path: 'help', element: <HelpScreen /> },
        { path: 'yak', element: <YakScreen /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ])

export function App() {
  // Made when the app is, not when the file loads: around a drawn phone this page has no routes.
  const [router] = useState(createRouter)
  return (
    <Toast.Provider>
      <OrderProvider>
        <YakProvider>
          <RouterProvider router={router} />
        </YakProvider>
      </OrderProvider>
    </Toast.Provider>
  )
}
