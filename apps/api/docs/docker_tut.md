# iniciar meus containers
docker start saasdev-api 
docker start saasdev-frontend 
docker start saasdev-nginx 
docker start saasdev-redis 
docker start saasdev-worker

# restart
docker resstart saasdev-api 
docker resstart saasdev-frontend 
docker resstart saasdev-nginx 
docker resstart saasdev-redis 
docker resstart saasdev-worker

# parar container
docker stop saasdev-nginx
docker stop saasdev-frontend

# Remover container
docker stop gifted_cartwright
docker rm gifted_cartwright

# Entrar no container
docker exec -it 'nome do container' sh

# conferir o conteúdo
cat /etc/nginx/conf.d/default.conf

# Confirmar alteração
nginx -t

# Escrever no container
cat > /etc/nginx/conf.d/default.conf

# Backup do container para a maquina
cp ~/.docker/config.json ~/.docker/config.json.bkp

# Verificar Memoria
free -h
df -h

# Limpar o cache do builder
docker builder prune -af
docker system prune -af
docker image prune -af

# Verificar consumo do docker
docker stats --no-stream

# Verificar builder corrompido
docker buildx ls
docker builder prune -af

# Builder sem crendencias
docker build --pull=false -t teste-api .

# Estado dos cntainers
docker ps -a

# Verificar Log
docker logs saasdev-frontend --tail 200
docker logs saasdev-nginx --tail 200

# Tabela de Containers
docker ps --format "table {{.Names}}\t{{.Status}}"

# Recriar containers
docker compose down
docker compose up -d --build

# Confirmar se um container consegue acessar um arquivo
docker exec saasdev-api \
  ls -l scripts/inventory/run-integration-tests.js

# Executar um arquivo dentro do container
docker exec saasdev-api \
  node scripts/inventory/run-integration-tests.js

# identificar os serviços Docker.
docker compose config --services

# Buscar arquivo pelo nome
find src -name "*stock*worker*"

# Rede Docker
docker run -d \
  --name saasdev-redis-test \
  --network saas-dev_saasdev\
  --restart no \
  redis:7-alpine

# Id_Rede Test
9d149b15d4d65f3d24d74e697f1ddc2908a408ac2ce6afe9fffa6105204b9ce1

Esse container será utilizado somente pelos testes.

Não precisamos publicar a porta 6379 no host.

Verificar se iniciou
docker ps --filter name=saasdev-redis-test
docker exec saasdev-redis-test redis-cli ping

Resultado esperado:
PONG

# Verificar a comunicação com a API
docker exec saasdev-api node -e '
const Redis = require("ioredis");

const redis = new Redis({
  host: "saasdev-redis-test",
  port: 6379,
  db: 1,
  maxRetriesPerRequest: null,
  connectTimeout: 5000,
});

redis.ping()
  .then((result) => {
    console.log("Redis de testes:", result);
  })
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => redis.disconnect());
'

# Executar arquivo dentro do container
docker exec saasdev-api sh -c '
TEST_DATABASE_URL=$(node -e "
const url = new URL(process.env.DATABASE_URL);

if (url.pathname !== \"/saasdev\") {
  process.exit(1);
}

url.pathname = \"/saasdev_test\";
console.log(url.toString());
") || exit 1

DATABASE_URL="$TEST_DATABASE_URL" \
ALLOW_INVENTORY_TESTS=YES \
TEST_REDIS_URL="redis://saasdev-redis-test:6379/1" \
node --test \
tests/integration/inventory/stock-worker.test.js
'

# Backup do banco postgres saasdev

<!-- criar a pasta com o arquivo -->
mkdir -p backups

docker exec saasdev-postgres \
  pg_dump -U saasdev -d saasdev -Fc \
  > backups/saasdev-before-stock-deploy.dump

<!-- confirmação de criaçõa -->
ls -lh backups/saasdev-before-stock-deploy.dump

<!-- verificar integridade -->
pg_restore -l backups/saasdev-before-stock-deploy.dump
