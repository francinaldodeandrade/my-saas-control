const app = require("./app");

const queueBoard =
  require(
    "./jobs/bull-board"
  );

app.use(
  "/admin/queues",
  queueBoard.getRouter()
);

app.listen(3000, () => {
  console.log(
    "🚀 SaaS.Dev API running on port 3000"
  );
});