const stockQueue = require(
  "../../jobs/queues/stock.queue"
);

const retries = require(
  "../../jobs/helpers/retries"
);

async function receive(
  payload
) {

  return stockQueue.add(
    "stock-receive",
    payload,
    retries
  );

}

async function issue(
  payload
) {

  return stockQueue.add(
    "stock-issue",
    payload,
    retries
  );

}

async function transfer(
  payload
) {

  return stockQueue.add(
    "stock-transfer",
    payload,
    retries
  );

}

async function receivePurchase(
  payload
) {

  return stockQueue.add(
    "purchase-receive",
    payload,
    retries
  );

}

async function shipSale(
  payload
) {

  return stockQueue.add(
    "sales-ship",
    payload,
    retries
  );

}

module.exports = {

  receive,

  issue,

  transfer,

  receivePurchase,

  shipSale,

};
