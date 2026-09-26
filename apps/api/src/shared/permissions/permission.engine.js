const prisma = require(
  "../../infrastructure/prisma/client"
);

async function can(
  roleId,
  permissionCode
) {

  const permission =
    await prisma.rolePermission
      .findFirst({
        where: {
          roleId,

          permission: {
            code:
              permissionCode,
          },
        },
      });

  return !!permission;
}

module.exports = {
  can,
};