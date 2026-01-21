// server/routes/orders.js
const express = require("express");
const router = express.Router();

module.exports = (Order) => {
  router.post("/", async (req, res) => {
    const { orderNumber, items, totalPrice } = req.body;
    
    try {
      await Order.create({
        orderNumber,
        items: JSON.stringify(items),
        totalPrice
      });

      return res.status(200).json({
        message: "주문 저장 완료"
      });

    } catch (err) {
      console.error(err);
      return res.status(500).json({
        error: "주문 저장 실패"
      });
    }
  });
  return router;
};