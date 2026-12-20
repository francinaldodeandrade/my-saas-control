import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  Warehouse,
  Settings,
} from "lucide-react";

import {
  PERMISSIONS,
} from "./permissions";

export const menuItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },

  {
    label: "CRM",
    icon: Users,

    children: [
      // {
      //   label: "Clientes",
      //   path: "/crm/customers",
      // },
      {
  label: "Clientes",

  path: "/crm/customers",

  permission:
    PERMISSIONS.CUSTOMER_VIEW,
},
      {
        label: "Fornecedores",
        path: "/crm/suppliers",
      },
    ],
  },

  {
    label: "Estoque",
    icon: Warehouse,

    children: [
      {
        label: "Categorias",
        path: "/inventory/categories",
      },
      {
        label: "Unidades",
        path: "/inventory/units",
      },
      {
        label: "Produtos",
        path: "/inventory/products",
      },
      {
        label: "Depósitos",
        path: "/inventory/warehouses",
      },
      {
        label: "Saldo Estoque",
        path: "/inventory/stock",
      },
      // {
      //   label: "Movimentações",
      //   path: "/stock/movements",
      // },
      {
  label: "Movimentações",
  path: "/inventory/stock/movements",
}
    ],
  },

  {
    label: "Compras",
    icon: ShoppingCart,

    children: [
      {
        label: "Pedidos",
        path: "/purchasing/orders",
      },

      {
        label: "Recebimentos",
        path: "/purchasing/receiving",
      },
    ],
  },

  {
  label: "Configurações",

  icon: Settings,

  children: [
    {
      label: "Usuários",

      path: "/settings/users",

      permission:
        PERMISSIONS.USER_VIEW,
    },

    {
      label: "Perfis",

      path: "/settings/roles",

      permission:
        PERMISSIONS.ROLE_VIEW,
    },

    {
      label: "Permissões",

      path:
        "/settings/permissions",

      permission:
        PERMISSIONS.ROLE_EDIT,
    },
  ],
}
];