const PREFIXES = require(
  "./codePrefixes"
);

function generateCode(
  entity,
  sequence
) {

  const prefix =
    PREFIXES[entity];

  if (!prefix) {
    throw new Error(
      `Prefixo não encontrado para ${entity}`
    );
  }

  return `${prefix}-${String(
    sequence
  ).padStart(6, "0")}`;
}

module.exports = generateCode;