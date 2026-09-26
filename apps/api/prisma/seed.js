const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {

  console.log("🚀 Iniciando Seed SaaS.Dev");

  // PLANOS

  const starter = await prisma.plan.upsert({
    where: {
      name: "Starter"
    },
    update: {},
    create: {
      name: "Starter",
      description: "Plano inicial",
      monthlyPrice: 49.90
    }
  });

  const professional = await prisma.plan.upsert({
    where: {
      name: "Professional"
    },
    update: {},
    create: {
      name: "Professional",
      description: "Plano profissional",
      monthlyPrice: 149.90
    }
  });

  const enterprise = await prisma.plan.upsert({
    where: {
      name: "Enterprise"
    },
    update: {},
    create: {
      name: "Enterprise",
      description: "Plano corporativo",
      monthlyPrice: 299.90
    }
  });

  // ROLE

  const adminRole = await prisma.role.upsert({
    where: {
      name: "ADMIN"
    },
    update: {},
    create: {
      name: "ADMIN",
      description: "Administrador do Tenant"
    }
  });

  // TENANT

  const tenant = await prisma.tenant.upsert({
    where: {
      slug: "saas-dev"
    },
    update: {},
    create: {
      businessName: "SaaS.Dev Tecnologia LTDA",
      brandName: "SaaS.Dev",
      slug: "saas-dev",
      planId: enterprise.id
    }
  });

  // BRANCH

  const branch = await prisma.branch.upsert({
    where: {
      tenantId_code: {
        tenantId: tenant.id,
        code: "MAT"
      }
    },
    update: {},
    create: {
      tenantId: tenant.id,
      code: "MAT",
      name: "Matriz"
    }
  });

  // SENHA

  const passwordHash = await bcrypt.hash(
    "123456",
    10
  );

  // USUÁRIO MASTER

  await prisma.user.upsert({
    where: {
      email: "admin@saasdev.local"
    },
    update: {},
    create: {
      tenantId: tenant.id,
      roleId: adminRole.id,
      name: "Administrador SaaS.Dev",
      email: "admin@saasdev.local",
      passwordHash
    }
  });

  console.log("✅ Seed executado com sucesso");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
