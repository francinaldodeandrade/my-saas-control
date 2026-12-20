# iniciar meus containers
docker start saasdev-api 
docker start saasdev-frontend 
docker start saasdev-nginx 
docker start saasdev-redis 
docker start saasdev-worker
docker start saasdev-postgres
docker start postgres

# recriar imagem dos containers
docker build -t saas-dev-api .
docker compose up -d

# Derrubar container
docker compose down

# Recriar container
docker compose build api --no-cache
docker compose up -d

# subir o container postgress
docker start saasdev-postgres
docker start postgres

# entrar no banco

docker exec -it saasdev-postgres psql -U saasdev -d saasdev

# Verificar arquivo no container
docker exec saasdev-api ls scripts/inventory

# teste de saída

curl http://localhost:3000/health

http://localhost:5173

# visual studio
npx prisma studio

# entrar no banco
docker exec -it saasdev-postgres psql -U saasdev -d saasdev

# listar tabelas
\dt

# Vizualizar conteúdo de uma tabela
SELECT * FROM nome_da_tabela;

ex.: 
SELECT * FROM clientes;
# Limitar o contúdo de uma tabela
SELECT * FROM clientes LIMIT 10;

# verificar registros
SELECT * FROM customers;
SELECT * FROM suppliers;
SELECT * FROM contacts;
SELECT * FROM addresses

# Apagar registros
DELETE FROM addresses;
DELETE FROM contacts;
DELETE FROM suppliers;
DELETE FROM customers;

# Ver a estrutura da tabela no psql
\d nome_da_tabela

-- Ver a estrutura da tabela no psql
\d clientes

-- Ver apenas algumas colunas
SELECT id, nome, email
FROM clientes;

-- Contar registros
SELECT COUNT(*)
FROM clientes;

# Filtrar registros
-- Filtrar por valor exato:
SELECT *
FROM clientes
WHERE cidade = 'São Paulo';

-- Filtrar por número:
SELECT *
FROM produtos
WHERE preco > 100;

-- Filtrar por data:
SELECT *
FROM pedidos
WHERE data_pedido >= '2026-01-01';

# Operadores mais comuns
=   -- igual
<>  -- diferente
>   -- maior que
<   -- menor que
>=  -- maior ou igual
<=  -- menor ou igual

Ex.:
SELECT *
FROM funcionarios
WHERE salario >= 5000;

-- Múltiplas condições
SELECT *
FROM clientes
WHERE cidade = 'Recife'
  AND idade >= 18;

SELECT *
FROM clientes
WHERE cidade = 'Recife'
   OR cidade = 'João Pessoa';

# Procurar texto
SELECT *
FROM clientes
WHERE nome LIKE 'Jo%';

-- Retorna nomes que começam com "Jo"
SELECT *
FROM clientes
WHERE nome LIKE '%silva%';

# Verificar valores nulos
SELECT *
FROM clientes
WHERE email IS NULL;

SELECT *
FROM clientes
WHERE email IS NOT NULL;

# Filtrar por lista de valores
SELECT *
FROM clientes
WHERE cidade IN ('Recife', 'João Pessoa', 'Natal');

Ex.:
SELECT id, nome, email
FROM clientes
WHERE cidade = 'João Pessoa'
  AND idade >= 18
ORDER BY nome;

# Listar sequencia e codigos da tabela
SELECT
  code,
  sequence
FROM nome_tabela;

SELECT
  entity,
  "currentValue"
FROM sequences
ORDER BY entity;

# Criar um produto acabado para o teste
SELECT id, name
FROM categories;

SELECT id, code
FROM units;

curl -X POST http://localhost:3000/products \
-H "Authorization: Bearer SEU_TOKEN" \
-H "Content-Type: application/json" \
-d '{
  "categoryId":"ID_DA_CATEGORIA",
  "unitId":"ID_DA_UNIDADE",
  "name":"Produto Acabado Teste",
  "productType":"FINISHED_PRODUCT",
  "costPrice":10,
  "salePrice":20,
  "stockControlled":true
}'

# Verificar o fornecedor, produto e clientes
SELECT
  id,
  code,
  name
FROM suppliers;

SELECT
  id,
  code,
  name
FROM products;

SELECT
  id,
  code,
  name
FROM customers;

# Verificar o produto apenas raw_material
SELECT
  id,
  code,
  name
FROM products
WHERE "productType" = 'RAW_MATERIAL';

# Ativar e Desativer Products
UPDATE tenant_settings
SET "allowRawMaterialPurchase" = true;

UPDATE tenant_settings
SET "allowRawMaterialPurchase" = false;

# Atualizar no banco manualmente
UPDATE purchase_orders
SET status = 'RECEIVED'
WHERE id =
'd25c81ff-7afa-4a63-bf4e-8110de1f4615';