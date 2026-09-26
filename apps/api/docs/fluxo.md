Compra
 ↓
Purchase Order
 ↓
APPROVED
 ↓
RECEIVE
 ↓
Queue
 ↓
Worker
 ↓
StockMovement IN

Venda
 ↓
Sales Order
 ↓
APPROVED
 ↓
SHIP
 ↓
Queue
 ↓
Worker
 ↓
StockMovement OUT

1. criar pedido
curl -X POST http://localhost:3000/purchase-orders \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "supplierId":"e2063426-a4a0-4729-a011-d92984e0fa98",
  "notes":"Teste assíncrono",
  "items":[
    {
      "productId":"95e6d374-beba-4336-b43f-75e09bfcee57",
      "quantity":20,
      "unitPrice":5
    }
  ]
}'

2. Aprovar pedido
curl -X PUT http://localhost:3000/purchase-orders/ID_DO_PEDIDO \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "status":"APPROVED"
}'

3. receber pedido
curl -X POST \
http://localhost:3000/purchase-orders/ID_DO_PEDIDO/receive \
-H "Authorization: Bearer SEU_TOKEN"

4. Criar venda
curl -X POST http://localhost:3000/sales-orders \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "customerId":"36639ebc-d333-4f31-a07a-4e10b0dcdd2a",
  "notes":"Teste assíncrono venda",
  "items":[
    {
      "productId":"95e6d374-beba-4336-b43f-75e09bfcee57",
      "quantity":5,
      "unitPrice":20
    }
  ]
}'

5. Aprovar venda
curl -X PUT http://localhost:3000/sales-orders/ID_DA_VENDA \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "status":"APPROVED"
}'

6. expedir venda
curl -X POST \
http://localhost:3000/sales-orders/ID_DA_VENDA/ship \
-H "Authorization: Bearer SEU_TOKEN"


# Execuções
saasdev=# \dt;
               List of relations
 Schema |        Name        | Type  |  Owner
--------+--------------------+-------+---------
 public | _prisma_migrations | table | saasdev
 public | addresses          | table | saasdev
 public | audit_logs         | table | saasdev
 public | branches           | table | saasdev
 public | categories         | table | saasdev
 public | contacts           | table | saasdev
 public | customers          | table | saasdev
 public | devices            | table | saasdev
 public | failed_jobs        | table | saasdev
 public | features           | table | saasdev
 public | job_executions     | table | saasdev
 public | permissions        | table | saasdev
 public | plan_features      | table | saasdev
 public | plan_limits        | table | saasdev
 public | plans              | table | saasdev
 public | products           | table | saasdev
 public | purchase_items     | table | saasdev
 public | purchase_orders    | table | saasdev
 public | role_permissions   | table | saasdev
 public | roles              | table | saasdev
 public | sequences          | table | saasdev
 public | stock_movements    | table | saasdev
 public | suppliers          | table | saasdev
 public | tenant_settings    | table | saasdev
 public | tenants            | table | saasdev
 public | units_of_measure   | table | saasdev
 public | user_sessions      | table | saasdev
 public | users              | table | saasdev
 public | warehouses         | table | saasdev
(29 rows)

saasdev=# SELECT id, name
FROM units_of_measure;
                  id                  |    name
--------------------------------------+------------
 ea7b06d0-e484-4ee4-9879-e8f1e886900e | Quilograma
(1 row)

saasdev=# SELECT
  id,
  code,
  name,
  "productType"
FROM products;
saasdev=# UPDATE tenant_settings
SET "allowFinishedProductPurchase" = false;
UPDATE 1
saasdev=# SELECT id, name
FROM suppliers;
                  id                  |        name
--------------------------------------+---------------------
 918a33a3-b1bd-43ab-aaa3-b4d2ec29a518 | Bella Madian
 e2063426-a4a0-4729-a011-d92984e0fa98 | Natal Ordenhadeiras
(2 rows)

saasdev=# ^C
saasdev=# SELECT
  id,
  code,
  name
FROM suppliers;
                  id                  |    code    |        name
--------------------------------------+------------+---------------------
 918a33a3-b1bd-43ab-aaa3-b4d2ec29a518 | SUP-000001 | Bella Madian
 e2063426-a4a0-4729-a011-d92984e0fa98 | SUP-000002 | Natal Ordenhadeiras
(2 rows)

saasdev=# SELECT
  id,
  code,
  name
FROM products;
                  id                  |    code    |         name
--------------------------------------+------------+-----------------------
 95e6d374-beba-4336-b43f-75e09bfcee57 | PRD-000001 | Açúcar
 607f86ea-e01c-433b-9604-430acf4402ad | PRD-000002 | Farinha de Trigo
 dee35e9e-1a60-4779-882f-ccb39607edde | PRD-000003 | Produto Acabado Teste
(3 rows)

saasdev=# SELECT
  id,
  code,
  name
FROM products
WHERE "productType" = 'RAW_MATERIAL';
                  id                  |    code    |       name
--------------------------------------+------------+------------------
 95e6d374-beba-4336-b43f-75e09bfcee57 | PRD-000001 | Açúcar
 607f86ea-e01c-433b-9604-430acf4402ad | PRD-000002 | Farinha de Trigo
(2 rows)

saasdev=# SELECT *
FROM job_executions
ORDER BY "processedAt" DESC;
saasdev=# SELECT
  type,
  quantity,
  "referenceType",
  "referenceId"
FROM stock_movements
ORDER BY "createdAt" DESC;
 type | quantity | referenceType | referenceId
------+----------+---------------+-------------
(0 rows)

saasdev=# SELECT
  code,
  status
FROM purchase_orders
ORDER BY sequence DESC;
   code    |  status
-----------+----------
 PO-000008 | APPROVED
 PO-000001 | CANCELED
(2 rows)

saasdev=# SELECT
  count(*)
FROM stock_movements
WHERE "referenceId" = 'ID_DO_PEDIDO';
 count
-------
     0
(1 row)

saasdev=# SELECT *
FROM job_executions
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
saasdev=# DELETE FROM job_executions
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
DELETE 1
saasdev=# DELETE FROM job_executions
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
DELETE 0
saasdev=# SELECT
  id,
  code,
  status
FROM purchase_orders;
                  id                  |   code    |  status
--------------------------------------+-----------+----------
 4e23ef22-0338-4838-a3ac-9ee74bafdfec | PO-000001 | CANCELED
 87ae0592-f40e-4f7d-b60d-61a07f63d3e5 | PO-000008 | APPROVED
(2 rows)

saasdev=# SELECT *
FROM job_executions
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
saasdev=# DELETE FROM job_executions
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
DELETE 1
saasdev=# SELECT *
FROM job_executions
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
 id | tenantId | queue | referenceType | referenceId | processedAt
----+----------+-------+---------------+-------------+-------------
(0 rows)

saasdev=# SELECT
  code,
  status
FROM purchase_orders;
   code    |  status
-----------+----------
 PO-000001 | CANCELED
 PO-000008 | RECEIVED
(2 rows)

saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements;
 type | quantity | referenceType
------+----------+----------------
 IN   |       10 | PURCHASE_ORDER
(1 row)

saasdev=# SELECT
  id,
  code,
  status
FROM purchase_orders
ORDER BY sequence;
                  id                  |   code    |  status
--------------------------------------+-----------+----------
 4e23ef22-0338-4838-a3ac-9ee74bafdfec | PO-000001 | CANCELED
 87ae0592-f40e-4f7d-b60d-61a07f63d3e5 | PO-000008 | RECEIVED
(2 rows)

saasdev=# DELETE FROM job_executions
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
DELETE 1
saasdev=# DELETE FROM stock_movements
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
DELETE 1
saasdev=# UPDATE purchase_orders
SET status = 'APPROVED'
WHERE id =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
UPDATE 1
saasdev=# UPDATE purchase_orders
SET status = 'APPROVED'
WHERE id =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
UPDATE 1
saasdev=# SELECT
  COUNT(*)
FROM stock_movements
WHERE "referenceId" =
'87ae0592-f40e-4f7d-b60d-61a07f63d3e5';
 count
-------
     1
(1 row)

saasdev=# SELECT
  id,
  code,
  name
FROM products;
                  id                  |    code    |         name
--------------------------------------+------------+-----------------------
 95e6d374-beba-4336-b43f-75e09bfcee57 | PRD-000001 | Açúcar
 607f86ea-e01c-433b-9604-430acf4402ad | PRD-000002 | Farinha de Trigo
 dee35e9e-1a60-4779-882f-ccb39607edde | PRD-000003 | Produto Acabado Teste
(3 rows)

saasdev=# SELECT
  id,
  code,
  name
FROM warehouses;
                  id                  | code  |            name
--------------------------------------+-------+----------------------------
 1289841c-9ebd-49c1-952d-89fb6d487d1b | MP001 | Almoxarifado Matéria Prima
 13f1201f-1e48-412a-ad46-ab7fe6eb244f | PA001 | Produto Acabado
(2 rows)

saasdev=# SELECT
  type,
  quantity,
  notes,
  "referenceType"
FROM stock_movements
ORDER BY "createdAt" DESC
LIMIT 10;
    type    | quantity |         notes         | referenceType
------------+----------+-----------------------+----------------
 ADJUSTMENT |       -4 | Avarias               | ADJUSTMENT
 ADJUSTMENT |        5 | Ajuste positivo       | ADJUSTMENT
 IN         |       10 | Recebimento PO-000008 | PURCHASE_ORDER
(3 rows)

saasdev=# SELECT
  id,
  code
FROM warehouses;
                  id                  | code
--------------------------------------+-------
 1289841c-9ebd-49c1-952d-89fb6d487d1b | MP001
 13f1201f-1e48-412a-ad46-ab7fe6eb244f | PA001
(2 rows)

saasdev=# SELECT
  warehouseId,
  type,
  quantity,
  "referenceType"
FROM stock_movements
ORDER BY "createdAt" DESC
LIMIT 5;
ERROR:  column "warehouseid" does not exist
LINE 2:   warehouseId,
          ^
HINT:  Perhaps you meant to reference the column "stock_movements.warehouseId".
saasdev=# SELECT
  warehouseId,
  type,
  quantity,
  "referenceType"
FROM stock_movements
ORDER BY "createdAt" DESC
LIMIT 5;
ERROR:  column "warehouseid" does not exist
LINE 2:   warehouseId,
          ^
HINT:  Perhaps you meant to reference the column "stock_movements.warehouseId".
saasdev=# SELECT
  warehouseId,
  type,
  quantity,
  "referenceType"
FROM stock_movements
ORDER BY "createdAt" DESC
LIMIT 5;
ERROR:  column "warehouseid" does not exist
LINE 2:   warehouseId,
          ^
HINT:  Perhaps you meant to reference the column "stock_movements.warehouseId".
saasdev=# SELECT
  Id,
  type,
  quantity,
  "referenceType"
FROM stock_movements
ORDER BY "createdAt" DESC
LIMIT 5;
saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements
ORDER BY "createdAt" DESC
LIMIT 3;
 type | quantity | referenceType
------+----------+---------------
 IN   |       10 | TRANSFER
 OUT  |       10 | TRANSFER
 IN   |       10 | TRANSFER
(3 rows)

saasdev=# SELECT
  id,
  code,
  name
FROM warehouses;
                  id                  | code  |            name
--------------------------------------+-------+----------------------------
 1289841c-9ebd-49c1-952d-89fb6d487d1b | MP001 | Almoxarifado Matéria Prima
 13f1201f-1e48-412a-ad46-ab7fe6eb244f | PA001 | Produto Acabado
(2 rows)

saasdev=# SELECT
  id,
  code,
  name
FROM customers;
                  id                  |    code    |     name
--------------------------------------+------------+---------------
 0951827d-8bfd-4936-a966-43ac18d3bfe0 | CUS-000001 | Cliente Teste
 36639ebc-d333-4f31-a07a-4e10b0dcdd2a | CUS-000002 | Naldo Andrade
(2 rows)

saasdev=# SELECT
  id,
  code,
  name
FROM products;
                  id                  |    code    |         name
--------------------------------------+------------+-----------------------
 95e6d374-beba-4336-b43f-75e09bfcee57 | PRD-000001 | Açúcar
 607f86ea-e01c-433b-9604-430acf4402ad | PRD-000002 | Farinha de Trigo
 dee35e9e-1a60-4779-882f-ccb39607edde | PRD-000003 | Produto Acabado Teste
(3 rows)

saasdev=# SELECT
  code,
  sequence,
  status,
  "totalAmount"
FROM sales_orders;
   code    | sequence | status |            totalAmount
-----------+----------+--------+------------------------------------
 SO-000001 |        1 | DRAFT  | 100.000000000000000000000000000000
(1 row)

saasdev=# SELECT
  code,
  status
FROM sales_orders;
   code    |  status
-----------+----------
 SO-000001 | APPROVED
(1 row)

saasdev=# SELECT
 id, code,
  status
FROM sales_orders;
                  id                  |   code    |  status
--------------------------------------+-----------+----------
 cf05d53c-977f-4579-9ed2-ff9d8a0e4717 | SO-000001 | APPROVED
(1 row)

saasdev=# \d sales_orders;
saasdev=# SELECT
  code,
  status
FROM sales_orders;
   code    |  status
-----------+----------
 SO-000001 | APPROVED
(1 row)

saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements
ORDER BY "createdAt" DESC
LIMIT 10;
    type    | quantity | referenceType
------------+----------+----------------
 IN         |       10 | TRANSFER
 OUT        |       10 | TRANSFER
 IN         |       10 | TRANSFER
 OUT        |       10 | TRANSFER
 ADJUSTMENT |       -4 | ADJUSTMENT
 ADJUSTMENT |        5 | ADJUSTMENT
 IN         |       10 | PURCHASE_ORDER
(7 rows)

saasdev=# DELETE FROM job_executions
WHERE "referenceId" =
'cf05d53c-977f-4579-9ed2-ff9d8a0e4717';
DELETE 1
saasdev=# UPDATE sales_orders
SET status = 'APPROVED'
WHERE id =
'cf05d53c-977f-4579-9ed2-ff9d8a0e4717';
UPDATE 1
saasdev=# SELECT
  code,
  status
FROM sales_orders;
   code    |  status
-----------+----------
 SO-000001 | APPROVED
(1 row)

saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements
WHERE "referenceType" = 'SALES_ORDER'
ORDER BY "createdAt" DESC;
 type | quantity | referenceType
------+----------+---------------
(0 rows)

saasdev=# DELETE FROM job_executions
WHERE "referenceId" =
'cf05d53c-977f-4579-9ed2-ff9d8a0e4717';

UPDATE sales_orders
SET status = 'APPROVED'
WHERE id =
'cf05d53c-977f-4579-9ed2-ff9d8a0e4717';
DELETE 1
UPDATE 1
saasdev=# SELECT code, status
FROM sales_orders;
   code    | status
-----------+---------
 SO-000001 | SHIPPED
(1 row)

saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements
WHERE "referenceType" = 'SALES_ORDER';
 type | quantity | referenceType
------+----------+---------------
 OUT  |        5 | SALES_ORDER
(1 row)

saasdev=# \d sales_orders;
saasdev=# SELECT
  code,
  status
FROM purchase_orders
WHERE id = 'ID_DO_PEDIDO';
 code | status
------+--------
(0 rows)

saasdev=# SELECT
  code,
  status
FROM purchase_orders
WHERE id = '65b56851-93c1-4e37-b1fd-d0ef5b9018bb';
   code    |  status
-----------+----------
 PO-000009 | APPROVED
(1 row)

saasdev=# SELECT *
FROM stock_movements
WHERE "referenceId"='ID_DO_PEDIDO';
saasdev=# SELECT
  code,
  status
FROM purchase_orders
WHERE id = '65b56851-93c1-4e37-b1fd-d0ef5b9018bb';
   code    |  status
-----------+----------
 PO-000009 | RECEIVED
(1 row)

saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements
WHERE "referenceId"='65b56851-93c1-4e37-b1fd-d0ef5b9018bb';
 type | quantity | referenceType
------+----------+----------------
 IN   |       20 | PURCHASE_ORDER
(1 row)

saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements
WHERE "referenceId"='47d0f121-8e33-4810-8aec-b416bb53959e';
 type | quantity | referenceType
------+----------+---------------
(0 rows)

saasdev=# SELECT
  type,
  quantity,
  "referenceType"
FROM stock_movements
WHERE "referenceId"='47d0f121-8e33-4810-8aec-b416bb53959e';
 type | quantity | referenceType
------+----------+---------------
 OUT  |        5 | SALES_ORDER
(1 row)

saasdev=# SELECT
  code,
  status
FROM sales_orders
WHERE id='47d0f121-8e33-4810-8aec-b416bb53959e';
   code    | status
-----------+---------
 SO-000002 | SHIPPED
(1 row)

saasdev=#