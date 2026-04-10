import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    quantity: { type: Number, required: true }
  }
);

const OrderItem = mongoose.model('OrderItem', OrderItemSchema);
export default OrderItem;