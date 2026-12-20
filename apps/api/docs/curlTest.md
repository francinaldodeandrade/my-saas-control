# Pesquisar um caminho
find src/modules/inventory -type f | grep transfer
find src/modules/inventory -type f | grep adjustment
find src/modules/inventory -type f | grep transfer
find src/modules/inventory -type f | grep inventory

# Testar o worker
docker logs -f saasdev-worker

# Rota de depuração
http://localhost:3000/admin/queues

# adquirir token
1. Login

 curl -X POST http://localhost:3000/auth/login \
-H "Content-Type: application/json" \
-d '{
  "email":"admin@saasdev.local",
  "password":"123456"
}'

verificação de Login
curl http://localhost:3000/auth/me \
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTE5ZDk5ZC1jNjZiLTQ5YmYtYTlhZC00Mjc0M2YzM2EwNDAiLCJ0ZW5hbnRJZCI6IjVlOGUyNjk1LWQ1OTYtNDkwZi04YWI0LTQ1Mzg3ZjVhN2E0YSIsInJvbGVJZCI6IjM3ZjY5NWI1LWMwMzgtNDdkNS1iNDM3LWM4MWIzZmU4OGJiNSIsImVtYWlsIjoiYWRtaW5Ac2Fhc2Rldi5sb2NhbCIsImlhdCI6MTc5NzExMzEyMSwiZXhwIjoxNzk3MTk5NTIxfQ.Vb0jnSgb7MNKQczWMgdNbfQpGw2Na6Y-On1CTB-u64s"

2. criar cliente

curl -X POST http://localhost:3000/customers \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "name":"Cliente Teste",
  "document":"123456789",
  "email":"cliente@email.com",
  "phone":"83999999999"
}'

                  id                  | name  |       description       |        createdAt        |        updatedAt
--------------------------------------+-------+-------------------------+-------------------------+-------------------------
 37f695b5-c038-47d5-b437-c81b3fe88bb5 | ADMIN | Administrador do Tenant | 2026-09-06 18:21:42.026 | 2026-09-06 18:21:42.026



3. listar clientes

curl http://localhost:3000/customers \
-H "Authorization: Bearer SEU_TOKEN"

4. criar fornecedor

curl -X POST http://localhost:3000/suppliers \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "name":"Fornecedor Teste",
  "document":"11222333000199",
  "email":"fornecedor@email.com",
  "phone":"83988888888"
}'

5. listar fornecedor

curl http://localhost:3000/suppliers \
-H "Authorization: Bearer SEU_TOKEN"

6. criar contato pra fornecedor

curl -X POST http://localhost:3000/contacts \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "supplierId":"d92566dc-b140-4da0-ae30-cff24a1ceb72",
  "name":"Maria Souza",
  "position":"Compras",
  "email":"compras@fornecedor.com",
  "phone":"83999999999"
}'

7. criar endereço

curl -X POST http://localhost:3000/addresses \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "supplierId":"d92566dc-b140-4da0-ae30-cff24a1ceb72",
  "street":"Rua Cel José Avelino",
  "number":"721",
  "district":"Centro",
  "city":"Pombal",
  "state":"PB",
  "zipCode":"58840-000"
}'

8. criar produtos
curl -X POST http://localhost:3000/products \
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTE5ZDk5ZC1jNjZiLTQ5YmYtYTlhZC00Mjc0M2YzM2EwNDAiLCJ0ZW5hbnRJZCI6IjVlOGUyNjk1LWQ1OTYtNDkwZi04YWI0LTQ1Mzg3ZjVhN2E0YSIsInJvbGVJZCI6IjM3ZjY5NWI1LWMwMzgtNDdkNS1iNDM3LWM4MWIzZmU4OGJiNSIsImVtYWlsIjoiYWRtaW5Ac2Fhc2Rldi5sb2NhbCIsImlhdCI6MTc4ODc4ODU1NCwiZXhwIjoxNzg4ODc0OTU0fQ.hRx1Yc_1ufks2NLmbgtW84qvkQXvlNA_A7QH0NitmI8" \
-H "Content-Type: application/json" \
-d '{
  "categoryId":"9e8773b0-8c99-4b7d-a0d7-52c4c8fa7d12",
  "unitId":"d5f9ef5f-5f33-4cb7-92cf-e4ff6e9e6eb3",
  "name":"Farinha",
  "productType":"RAW_MATERIAL",
  "costPrice":10,
  "salePrice":15
}'

9. listar produtos

10. Criar um produto acabado
curl -X POST http://localhost:3000/products \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "categoryId":"de669280-cef8-431d-bb82-99175ad38f12",
  "unitId":"ea7b06d0-e484-4ee4-9879-e8f1e886900e",
  "name":"Produto Acabado Teste",
  "productType":"FINISHED_PRODUCT",
  "costPrice":10,
  "salePrice":20,
  "stockControlled":true
}'


11. Criar um pedido
curl -X POST http://localhost:3000/purchase-orders \
-H "Authorization: Bearer " \
-H "Content-Type: application/json" \
-d '{
  "supplierId":"e2063426-a4a0-4729-a011-d92984e0fa98",
  "notes":"Teste bloqueio produto acabado",
  "items":[
    {
      "productId":"dee35e9e-1a60-4779-882f-ccb39607edde",
      "quantity":5,
      "unitPrice":20
    }
  ]
}'

12. Listar pedidos
curl http://localhost:3000/purchase-orders \
-H "Authorization: Bearer SEU_TOKEN"

12. Aprovar Pedido
curl -X PUT http://localhost:3000/sales-orders/ID_DO_PEDIDO \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "status":"APPROVED"
}'
``

13. Ajustes de produtos
curl -X POST http://localhost:3000/stock-adjustments \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "productId":"95e6d374-beba-4336-b43f-75e09bfcee57",
  "warehouseId":"ID_DO_DEPOSITO",
  "quantity":-2,
  "notes":"Produto avariado"
}'

14. Transferencia de depositos
SELECT
  id,
  code
FROM warehouses;

curl -X POST http://localhost:3000/stock-transfers \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "productId":"95e6d374-beba-4336-b43f-75e09bfcee57",
  "originWarehouseId":"ID_MP001",
  "destinationWarehouseId":"ID_PA001",
  "quantity":10
}'

15. consultar saldo atual
curl http://localhost:3000/stock-balance/95e6d374-beba-4336-b43f-75e09bfcee57 \
-H "Authorization: Bearer SEU_TOKEN"