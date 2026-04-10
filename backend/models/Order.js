import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    orderDate: { type: Date, required: true },
    statuts: { type: String, required: true },
    total: { type: Number, required: true }
  }
);

const Order = mongoose.model('Order', OrderSchema);
export default Order;