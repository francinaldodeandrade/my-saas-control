const crypto = require("node:crypto");

const prisma = require(
  "../../../../src/infrastructure/prisma/client"
);

/**
 * Garante que os testes sejam executados
 * exclusivamente no banco saasdev_test.
 */
async function assertTestDatabase() {
  if (
    process.env.ALLOW_INVENTORY_TESTS !== "YES"
  ) {
    throw new Error(
      "Testes bloqueados. Defina ALLOW_INVENTORY_TESTS=YES."
    );
  }

  const result = await prisma.$queryRaw`
    SELECT current_database() AS name
  `;

  const databaseName = result[0]?.name;

  if (databaseName !== "saasdev_test") {
    throw new Error(
      `Banco inválido: ${databaseName}. Esperado: saasdev_test`
    );
  }

  return true;
}

/**
 * Cria os registros necessários para
 * os testes de integração do estoque.
 */
async function createInventoryFixture() {
  await assertTestDatabase();

  const unique = crypto.randomUUID().slice(0, 8);

  return prisma.$transaction(async (tx) => {
    // 1. Plano
    const plan = await tx.plan.create({
      data: {
        name: `Inventory Test Plan ${unique}`,
        description: "Plano para testes automatizados",
        monthlyPrice: 0,
        active: true,
      },
    });

    // 2. Tenant
    const tenant = await tx.tenant.create({
      data: {
        businessName: `Inventory Test ${unique}`,
        brandName: "Inventory Test",
        slug: `inventory-test-${unique}`,
        businessModel: "COMMERCE",
        planId: plan.id,
        active: true,
      },
    });

    // 3. Categoria
    const category = await tx.category.create({
      data: {
        tenantId: tenant.id,
        name: "Categoria de Teste",
        description: "Categoria para integração",
        active: true,
      },
    });

    // 4. Unidade de medida
    const unit = await tx.unitOfMeasure.create({
      data: {
        tenantId: tenant.id,
        code: "UN",
        name: "Unidade",
        active: true,
      },
    });

    // 5. Produto
    const product = await tx.product.create({
      data: {
        tenantId: tenant.id,
        sequence: 1,
        code: `TEST-${unique}`,
        name: "Produto de Teste",
        description: "Produto para testes de estoque",
        productType: "FINISHED_PRODUCT",
        categoryId: category.id,
        unitId: unit.id,
        costPrice: 10,
        salePrice: 20,
        stockControlled: true,
        active: true,
      },
    });

    // 6. Depósito de origem
    const originWarehouse =
      await tx.warehouse.create({
        data: {
          tenantId: tenant.id,
          warehouseType: "FINISHED_PRODUCT",
          code: "DEP-ORIGEM",
          name: "Depósito Origem",
          active: true,
        },
      });

    // 7. Depósito de destino
    const destinationWarehouse =
      await tx.warehouse.create({
        data: {
          tenantId: tenant.id,
          warehouseType: "FINISHED_PRODUCT",
          code: "DEP-DESTINO",
          name: "Depósito Destino",
          active: true,
        },
      });

    // Fornecedor de teste
   const supplier = 
    await tx.supplier.create({
    data: {
    tenantId: tenant.id,
    sequence: 1,
    code: `SUP-TEST-${unique}`,
    name: "Fornecedor de Teste",
    active: true,
      },
    });

// Cliente de teste
const customer = await tx.customer.create({
  data: {
    tenantId: tenant.id,
    sequence: 1,
    code: `CUS-TEST-${unique}`,
    name: "Cliente de Teste",
    active: true,
  },
});

    return {
      planId: plan.id,
      tenantId: tenant.id,
      categoryId: category.id,
      unitId: unit.id,
      productId: product.id,
      warehouseId: originWarehouse.id,
      destinationWarehouseId:
        destinationWarehouse.id,
      supplierId: supplier.id,
      customerId: customer.id,
    };
  });
}

/**
 * Remove os registros criados pela fixture.
 *
 * A remoção ocorre em ordem inversa
 * às dependências do Prisma.
 *
 * Use somente após concluir os testes.
 */
// async function cleanupInventoryFixture(fixture) {
//   await assertTestDatabase();

//   if (
//     !fixture ||
//     !fixture.tenantId ||
//     !fixture.planId
//   ) {
//     throw new Error(
//       "Fixture inválida para limpeza"
//     );
//   }

//   const {
//     tenantId,
//     planId,
//   } = fixture;

//   return prisma.$transaction(async (tx) => {
//     // Movimentações
//     await tx.stockMovement.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Saldos
//     await tx.stockBalance.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Reservas
//     await tx.stockReservation.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Itens de transferências
//     await tx.stockTransferItem.deleteMany({
//       where: {
//         transfer: {
//           tenantId,
//         },
//       },
//     });

//     // Transferências
//     await tx.stockTransfer.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Itens de inventário
//     await tx.inventoryCountItem.deleteMany({
//       where: {
//         inventory: {
//           tenantId,
//         },
//       },
//     });

//     // Inventários
//     await tx.inventoryCount.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Produtos
//     await tx.product.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Depósitos
//     await tx.warehouse.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Unidades
//     await tx.unitOfMeasure.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Categorias
//     await tx.category.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Configurações do tenant
//     await tx.tenantSettings.deleteMany({
//       where: {
//         tenantId,
//       },
//     });

//     // Tenant
//     await tx.tenant.delete({
//       where: {
//         id: tenantId,
//       },
//     });

//     // Plano
//     await tx.plan.delete({
//       where: {
//         id: planId,
//       },
//     });

//     await tx.purchaseItem.deleteMany({
//   where: {
//     purchaseOrder: {
//       tenantId,
//     },
//   },
// });

// await tx.purchaseOrder.deleteMany({
//   where: {
//     tenantId,
//   },
// });

// await tx.salesOrderItem.deleteMany({
//   where: {
//     salesOrder: {
//       tenantId,
//     },
//   },
// });

// await tx.salesOrder.deleteMany({
//   where: {
//     tenantId,
//   },
// });

// await tx.supplier.deleteMany({
//   where: {
//     tenantId,
//   },
// });

// await tx.customer.deleteMany({
//   where: {
//     tenantId,
//   },
// });

//     return {
//       success: true,
//       tenantId,
//     };
//   });
// }

async function cleanupInventoryFixture(fixture) {
  await assertTestDatabase();

  if (!fixture?.tenantId || !fixture?.planId) {
    throw new Error(
      "Fixture inválida para limpeza"
    );
  }

  const { tenantId, planId } = fixture;

  const tenant = await prisma.tenant.findUnique({
    where: {
      id: tenantId,
    },
  });

  if (
    !tenant ||
    !tenant.slug.startsWith("inventory-test-") ||
    tenant.planId !== planId
  ) {
    throw new Error(
      "Limpeza bloqueada: tenant de teste inválido"
    );
  }

  return prisma.$transaction(async (tx) => {
    // 1. Remover dependências de pedidos

    await tx.purchaseItem.deleteMany({
      where: {
        purchaseOrder: {
          tenantId,
        },
      },
    });

    await tx.salesOrderItem.deleteMany({
      where: {
        salesOrder: {
          tenantId,
        },
      },
    });

    // 2. Remover pedidos

    await tx.purchaseOrder.deleteMany({
      where: {
        tenantId,
      },
    });

    await tx.salesOrder.deleteMany({
      where: {
        tenantId,
      },
    });

    // 3. Remover movimentações e reservas

    await tx.stockMovement.deleteMany({
      where: {
        tenantId,
      },
    });

    await tx.stockReservation.deleteMany({
      where: {
        tenantId,
      },
    });

    await tx.stockBalance.deleteMany({
      where: {
        tenantId,
      },
    });

    // 4. Remover itens de transferências

    await tx.stockTransferItem.deleteMany({
      where: {
        transfer: {
          tenantId,
        },
      },
    });

    await tx.stockTransfer.deleteMany({
      where: {
        tenantId,
      },
    });

    // 5. Remover inventários físicos

    await tx.inventoryCountItem.deleteMany({
      where: {
        inventory: {
          tenantId,
        },
      },
    });

    await tx.inventoryCount.deleteMany({
      where: {
        tenantId,
      },
    });

    // 6. Remover execuções de jobs

    await tx.jobExecution.deleteMany({
      where: {
        tenantId,
      },
    });

    // 7. Remover produtos

    await tx.product.deleteMany({
      where: {
        tenantId,
      },
    });

    // 8. Remover localizações dos depósitos

    await tx.warehouseLocation.deleteMany({
      where: {
        warehouse: {
          tenantId,
        },
      },
    });

    // 9. Remover depósitos

    await tx.warehouse.deleteMany({
      where: {
        tenantId,
      },
    });

    // 10. Remover unidades e categorias

    await tx.unitOfMeasure.deleteMany({
      where: {
        tenantId,
      },
    });

    await tx.category.deleteMany({
      where: {
        tenantId,
      },
    });

    // 11. Remover contatos e endereços

    await tx.contact.deleteMany({
      where: {
        tenantId,
      },
    });

    await tx.address.deleteMany({
      where: {
        tenantId,
      },
    });

    // 12. Remover fornecedores e clientes

    await tx.supplier.deleteMany({
      where: {
        tenantId,
      },
    });

    await tx.customer.deleteMany({
      where: {
        tenantId,
      },
    });

    // 13. Remover configurações

    await tx.tenantSettings.deleteMany({
      where: {
        tenantId,
      },
    });

    // 14. Remover tenant

    await tx.tenant.delete({
      where: {
        id: tenantId,
      },
    });

    // 15. Remover plano

    await tx.plan.delete({
      where: {
        id: planId,
      },
    });

    return {
      success: true,
      tenantId,
    };
  });
}

module.exports = {
  assertTestDatabase,
  createInventoryFixture,
  cleanupInventoryFixture,
};