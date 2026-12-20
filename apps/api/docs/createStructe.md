# Árvore de diretórios
find src/modules/inventory -type f

grep -R -n "stock-balance.routes" src

# Criar Estrutura back-end
mkdir -p src/modules/crm/customers

mkdir -p src/modules/crm/customers/controllers
mkdir -p src/modules/crm/customers/services
mkdir -p src/modules/crm/customers/routes

mkdir -p src/modules/crm/suppliers

mkdir -p src/modules/crm/suppliers/controllers
mkdir -p src/modules/crm/suppliers/services
mkdir -p src/modules/crm/suppliers/routes

mkdir -p src/modules/crm/contacts

mkdir -p src/modules/crm/contacts/controllers
mkdir -p src/modules/crm/contacts/services
mkdir -p src/modules/crm/contacts/routes

mkdir -p src/modules/crm/addresses

mkdir -p src/modules/crm/addresses/controllers
mkdir -p src/modules/crm/addresses/services
mkdir -p src/modules/crm/addresses/routes

mkdir -p src/modules/inventory/categories/controllers
mkdir -p src/modules/inventory/categories/services
mkdir -p src/modules/inventory/categories/routes

mkdir -p src/modules/inventory/units/controllers
mkdir -p src/modules/inventory/units/services
mkdir -p src/modules/inventory/units/routes

mkdir -p src/modules/inventory/products/controllers
mkdir -p src/modules/inventory/products/services
mkdir -p src/modules/inventory/products/routes

mkdir -p src/modules/inventory/warehouses/controllers
mkdir -p src/modules/inventory/warehouses/services
mkdir -p src/modules/inventory/warehouses/routes

mkdir -p src/modules/inventory/stock-movements/controllers
mkdir -p src/modules/inventory/stock-movements/services
mkdir -p src/modules/inventory/stock-movements/routes

mkdir -p src/modules/inventory/stock-balance/controllers
mkdir -p src/modules/inventory/stock-balance/services
mkdir -p src/modules/inventory/stock-balance/routes