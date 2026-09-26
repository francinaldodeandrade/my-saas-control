const prisma = require("../../../../infrastructure/prisma/client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function login(email, password) {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
    include: {
      tenant: true,
      role: true,
    },
  });

  if (!user) {
    throw new Error("Usuário não encontrado");
  }

  if (!user.active) {
    throw new Error("Usuário inativo");
  }

  const validPassword = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!validPassword) {
    throw new Error("Senha inválida");
  }

  const token = jwt.sign(
    {
      userId: user.id,
      tenantId: user.tenantId,
      roleId: user.roleId,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn:
        process.env.JWT_EXPIRES_IN || "1d",
    }
  );

  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      lastLoginAt: new Date(),
    },
  });

  await prisma.userSession.create({
    data: {
      userId: user.id,
      token,
      expiresAt: new Date(
        Date.now() + 24 * 60 * 60 * 1000
      ),
    },
  });

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      active: user.active,

      role: {
        id: user.role.id,
        name: user.role.name,
      },

      tenant: {
        id: user.tenant.id,
        brandName: user.tenant.brandName,
        slug: user.tenant.slug,
        logoUrl: user.tenant.logoUrl,
        primaryColor: user.tenant.primaryColor,
        secondaryColor: user.tenant.secondaryColor,
      },
    },
  };
}

async function me(userId) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    include: {
      tenant: true,
      role: true,
    },
  });

  if (!user) {
    throw new Error("Usuário não encontrado");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    active: user.active,

    role: {
      id: user.role.id,
      name: user.role.name,
    },

    tenant: {
      id: user.tenant.id,
      brandName: user.tenant.brandName,
      slug: user.tenant.slug,
      logoUrl: user.tenant.logoUrl,
      primaryColor: user.tenant.primaryColor,
      secondaryColor: user.tenant.secondaryColor,
    },
  };
}

async function logout(token) {
  await prisma.userSession.updateMany({
    where: {
      token,
    },
    data: {
      status: "REVOKED",
    },
  });

  return {
    success: true,
  };
}

module.exports = {
  login,
  logout,
  me,
};
