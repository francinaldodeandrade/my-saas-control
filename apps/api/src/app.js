const express = require("express");
const cors = require("cors");

const customerRoutes = require(
  "./modules/crm/customers/routes/customer.routes"
);

const supplierRoutes = require(
  "./modules/crm/suppliers/routes/supplier.routes"
);

const contactRoutes = require(
  "./modules/crm/contacts/routes/contact.routes"
);

const addressRoutes = require(
  "./modules/crm/addresses/routes/address.routes"
);

const categoryRoutes = require(
  "./modules/inventory/categories/routes/category.routes"
);

const unitRoutes = require(
  "./modules/inventory/units/routes/unit.routes"
);

const productRoutes = require(
  "./modules/inventory/products/routes/product.routes"
);

const warehouseRoutes = require(
  "./modules/inventory/warehouses/routes/warehouse.routes"
);

const stockMovementRoutes = require(
  "./modules/inventory/stock-movements/routes/stock-movement.routes"
);

const stockBalanceRoutes = require(
  "./modules/inventory/stock-balance/routes/stock-balance.routes"
);

const jobRoutes = require(
  "./modules/system/jobs/job.routes"
);

const errorMiddleware = require(
  "./shared/middlewares/error.middleware"
);

const errorRoutes = require(
  "./modules/system/error/error.routes"
);

const purchaseOrderRoutes =
  require(
    "./modules/purchasing/purchase-orders/routes/purchase-order.routes"
  );

const stockAdjustmentRoutes =
  require(
    "./modules/inventory/stock-adjustments/routes/stock-adjustment.routes"
  );

const stockTransferRoutes =
  require(
    "./modules/inventory/stock-transfers/routes/stock-transfer.routes"
  );

const inventoryCountRoutes =
require(
    "./modules/inventory/inventory-counts/routes/inventory-count.routes"
  );

const salesOrderRoutes =
  require(
    "./modules/sales/sales-orders/routes/sales-order.routes"
  );  


const authRoutes = require(
  "./modules/identity/auth/routes/auth.routes"
);

const dashboardRoutes = require(
    "./modules/dashboard/routes/dashboard.routes"
  );

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5174",
      "http://localhost:5173"
    ],
    credentials: true,
  })
);

console.log("APP CARREGADO");


app.get("/teste-rota", (req, res) => {
  res.json({
    ok: true
  });
});


app.use(express.json());

app.get("/health", (req, res) => {
  return res.json({
    status: "ok",
    service: "saas-dev-api",
    version: "3.0.0",
  });
});

/*
|--------------------------------------------------------------------------
| AUTH
|--------------------------------------------------------------------------
*/

 app.use("/auth", authRoutes);
// app.post(
//   "/auth/login",
//   (req, res) => {
//     return res.json({
//       ok: true,
//       direct: true
//     });
//   }
// );

/*
|--------------------------------------------------------------------------
| CRM
|--------------------------------------------------------------------------
*/

app.use("/customers", customerRoutes);

app.use("/suppliers", supplierRoutes);

app.use("/contacts", contactRoutes);

app.use("/addresses", addressRoutes);

// app.use("/dashboard", dashboardRoutes);

/*
|--------------------------------------------------------------------------
| INVENTORY
|--------------------------------------------------------------------------
*/

app.use("/categories", categoryRoutes);

app.use("/units", unitRoutes);

app.use("/products", productRoutes);

app.use("/warehouses", warehouseRoutes);

app.use("/stock-movements", stockMovementRoutes);

app.use("/stock-balance", stockBalanceRoutes);

/*
|--------------------------------------------------------------------------
| Middleware global erro
|--------------------------------------------------------------------------
*/
app.use("/error-test", errorRoutes);

app.use("/jobs", jobRoutes);

app.use( "/purchase-orders", purchaseOrderRoutes);


app.use("/stock-adjustments", stockAdjustmentRoutes);

app.use("/stock-transfers", stockTransferRoutes);

app.use("/inventory-counts", inventoryCountRoutes);

app.use("/sales-orders", salesOrderRoutes);

app.use(errorMiddleware);

module.exports = app;
