const {
  createBullBoard,
} = require(
  "@bull-board/api"
);

const {
  BullMQAdapter,
} = require(
  "@bull-board/api/bullMQAdapter"
);

const {
  ExpressAdapter,
} = require(
  "@bull-board/express"
);

const stockQueue =
  require(
    "./queues/stock.queue"
  );

const serverAdapter =
  new ExpressAdapter();

serverAdapter.setBasePath(
  "/admin/queues"
);

createBullBoard({
  queues: [
    new BullMQAdapter(
      stockQueue
    ),
  ],
  serverAdapter,
});

module.exports =
  serverAdapter;