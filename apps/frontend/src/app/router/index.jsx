import { createBrowserRouter } from "react-router-dom";

import UsersPage
  from "../../modules/settings/users/pages/UsersPage";

import RolesPage
  from "../../modules/settings/roles/pages/RolesPage";

import PermissionsPage
  from "../../modules/settings/permissions/pages/PermissionsPage";

import PermissionRoute
  from "../../modules/auth/guards/PermissionRoute";

import {
  PERMISSIONS,
} from "../../config/permissions";

// Teste
import TestApiPage
  from "../../modules/dashboard/pages/TestApiPage";

// Layouts
import AuthLayout from "../../layouts/AuthLayout";
import DashboardLayout from "../../layouts/DashboardLayout";

// Guards
import ProtectedRoute from "../../modules/auth/guards/ProtectedRoute";
import GuestRoute from "../../modules/auth/guards/GuestRoute";

// Auth
import LoginPage from "../../modules/auth/pages/LoginPage";

// Dashboard
import DashboardPage from "../../modules/dashboard/pages/DashboardPage";

// Customers
import CustomerListPage from "../../modules/crm/customers/pages/CustomerListPage";
//import CustomerCreatePage from "../../modules/crm/customers/pages/CustomerCreatePage";
//import CustomerEditPage from "../../modules/crm/customers/pages/CustomerEditPage";

// Suppliers
import SupplierListPage from "../../modules/crm/suppliers/pages/SupplierListPage";
//import SupplierCreatePage from "../../modules/crm/suppliers/pages/SupplierCreatePage";
//import SupplierEditPage from "../../modules/crm/suppliers/pages/SupplierEditPage";

// Categories
import CategoryListPage from "../../modules/inventory/categories/pages/CategoryListPage";
// import CategoryCreatePage from "../../modules/inventory/categories/pages/CategoryCreatePage";
// import CategoryEditPage from "../../modules/inventory/categories/pages/CategoryEditPage";

// Units
import UnitListPage from "../../modules/inventory/units/pages/UnitListPage";
// import UnitCreatePage from "../../modules/inventory/units/pages/UnitCreatePage";
// import UnitEditPage from "../../modules/inventory/units/pages/UnitEditPage";

// Products
import ProductListPage from "../../modules/inventory/products/pages/ProductListPage";
// import ProductCreatePage from "../../modules/inventory/products/pages/ProductCreatePage";
// import ProductEditPage from "../../modules/inventory/products/pages/ProductEditPage";

// Warehouses
import WarehouseListPage from "../../modules/inventory/warehouses/pages/WarehouseListPage";
//import WarehouseCreatePage from "../../modules/inventory/warehouses/pages/WarehouseCreatePage";
//import WarehouseEditPage from "../../modules/inventory/warehouses/pages/WarehouseEditPage";

// Stock
import StockDashboardPage from "../../modules/inventory/stock/pages/StockDashboardPage";
import StockMovementsPage from "../../modules/inventory/stock/pages/StockMovementsPage";

// stockBalance
import StockBalancePage from "../../modules/inventory/balances/pages/StockBalancePage";

// Purchase Orders
import PurchaseOrderListPage from "../../modules/purchasing/purchase-orders/pages/PurchaseOrderListPage";
import PurchaseOrderCreatePage from "../../modules/purchasing/purchase-orders/pages/PurchaseOrderCreatePage";
import PurchaseOrderEditPage from "../../modules/purchasing/purchase-orders/pages/PurchaseOrderEditPage";
import PurchaseOrderViewPage from "../../modules/purchasing/purchase-orders/pages/PurchaseOrderViewPage";

// Receiving
import ReceivingListPage from "../../modules/purchasing/receiving/pages/ReceivingListPage";
import ReceivingPage from "../../modules/purchasing/receiving/pages/ReceivingPage";

export const router = createBrowserRouter([
  // AUTH
  {
    element: (
      <GuestRoute>
        <AuthLayout />
      </GuestRoute>
    ),

    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
    ],
  },

  // Teste
  {
  path: "/test-api",
  element:
    <TestApiPage />,
},

  // ERP
  {
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),

    children: [
      // Dashboard
      {
        path: "/",
        element: <DashboardPage />,
      },

      {
        path: "/dashboard",
        element: <DashboardPage />,
      },

      // Customers
      {
        path: "/crm/customers",
        element: <CustomerListPage />,
      },
      // {
      //   path: "/crm/customers/new",
      //   element: <CustomerCreatePage />,
      // },
      // {
      //   path: "/crm/customers/edit/:id",
      //   element: <CustomerEditPage />,
      // },

      // Suppliers
      {
        path: "/crm/suppliers",
        element: <SupplierListPage />,
      },
      // {
      //   path: "/crm/suppliers/new",
      //   element: <SupplierCreatePage />,
      // },
      // {
      //   path: "/crm/suppliers/edit/:id",
      //   element: <SupplierEditPage />,
      // },

      // Categories
      {
        path: "/inventory/categories",
        element: <CategoryListPage />,
      },
      // {
      //   path: "/inventory/categories/new",
      //   element: <CategoryCreatePage />,
      // },
      // {
      //   path: "/inventory/categories/edit/:id",
      //   element: <CategoryEditPage />,
      // },

      // Units
      {
        path: "/inventory/units",
        element: <UnitListPage />,
      },
      // {
      //   path: "/inventory/units/new",
      //   element: <UnitCreatePage />,
      // },
      // {
      //   path: "/inventory/units/edit/:id",
      //   element: <UnitEditPage />,
      // },

      // Products
      {
        path: "/inventory/products",
        element: <ProductListPage />,
      },
      // {
      //   path: "/inventory/products/new",
      //   element: <ProductCreatePage />,
      // },
      // {
      //   path: "/inventory/products/edit/:id",
      //   element: <ProductEditPage />,
      // },

      // Warehouses
      {
        path: "/inventory/warehouses",
        element: <WarehouseListPage />,
      },
      // {
      //   path: "/inventory/warehouses/new",
      //   element: <WarehouseCreatePage />,
      // },
      // {
      //   path: "/inventory/warehouses/edit/:id",
      //   element: <WarehouseEditPage />,
      // },

      // Stock
      {
        path: "/inventory/stock",
        element: <StockDashboardPage />,
      },
      {
        path: "/inventory/stock/movements",
        element: <StockMovementsPage />,
      },

      // stockBalance
      {
       path: "/inventory/stock/balances",
       element: <StockBalancePage />,
      },

      // Purchase Orders
      {
        path: "/purchasing/orders",
        element: <PurchaseOrderListPage />,
      },
      {
        path: "/purchasing/orders/new",
        element: <PurchaseOrderCreatePage />,
      },
      {
        path: "/purchasing/orders/edit/:id",
        element: <PurchaseOrderEditPage />,
      },
      {
        path: "/purchasing/orders/view/:id",
        element: <PurchaseOrderViewPage />,
      },

      // Receiving
      {
        path: "/purchasing/receiving",
        element: <ReceivingListPage />,
      },
      {
        path: "/purchasing/receiving/:id",
        element: <ReceivingPage />,
      },

      // settings
      {
  path: "/settings/users",

  element: (
    <PermissionRoute
      permission={
        PERMISSIONS.USER_VIEW
      }
    >
      <UsersPage />
    </PermissionRoute>
  ),
},

{
  path: "/settings/roles",

  element: (
    <PermissionRoute
      permission={
        PERMISSIONS.ROLE_VIEW
      }
    >
      <RolesPage />
    </PermissionRoute>
  ),
},

{
  path:
    "/settings/permissions",

  element: (
    <PermissionRoute
      permission={
        PERMISSIONS.ROLE_EDIT
      }
    >
      <PermissionsPage />
    </PermissionRoute>
  ),
},

    ],
  },
]);


// import { createBrowserRouter } from "react-router-dom";
// import LoginPage from "../../modules/auth/pages/LoginPage";

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <LoginPage />,
//   },
// ]);