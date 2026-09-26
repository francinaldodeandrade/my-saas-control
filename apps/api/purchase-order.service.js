const prisma = require(
  "../../../../infrastructure/prisma/client"
);

const generateSequence = require(
  "../../../../shared/sequence/generateSequence"
);

const generateCode = require(
  "../../../../shared/code/generateCode"
);

const ENTITIES = require(
  "../../../../shared/sequence/entities"
);

const getTenantContext = require(
  "../../../../shared/tenant/getTenantContext"
);

const {
  validatePurchaseProduct,
} = require(
  "../../../../domain/business-rules/purchasing.rules"
);
