const express = require("express");
const cors = require("cors");
const { Sequelize } = require("sequelize");

const app = express();
app.use(cors());
app.use(express.json());

// Sequelize 연결
const sequelize = new Sequelize(
  "kiosk_db",
  "root",
  "root",
  {
    host: "localhost",
    dialect: "mysql",
    logging: console.log
  }
);

(async () => {
    try {
        await sequelize.authenticate();
        console.log("DB연결 성공");

        await sequelize.sync();
        console.log("sequelize sync 성공");
    } catch(err) {
        console.error("DB연결 실패: ", err)
    }
})();

// 모델 연결
const OrderModel = require("./models/Order");
const Order = OrderModel(sequelize);

// 라우터 연결
const orderRoutes = require("./routes/orders")(Order);
app.use("/orders", orderRoutes);

app.listen(3000, () => {
  console.log("서버 실행 중 (3000)");
});
