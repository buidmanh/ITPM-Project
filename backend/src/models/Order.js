import { Schema, Types, model } from "mongoose";

// Định nghĩa lại schema con cho Cart item để nhúng vào Order
const orderItemSchema = new Schema({
  Service_id: { type: String, required: true },
  Service_name: { type: String, required: true },
  Service_price: { type: String, required: true },
  Service_price_value: { type: Number, required: true }
});

const orderSchema = new Schema({
  Order_ID: {
    type: Types.ObjectId,
    default: () => new Types.ObjectId(),
    unique: true,
  },
  Customer_ID: {
    type: String, // Nên để String để khớp với Customer_ID bên model Customer (hoặc ObjectId nếu dùng _id)
    ref: "Customer",
    required: true,
  },
  TotalAmount: { type: Number, required: true },
  DateOrder: { type: Date, default: Date.now }, // Thêm default
  Schedule: { type: String, required: true }, // Frontend gửi string date ("2024-05-20"), nên để String hoặc Date
  
  // Thông tin khách hàng snapshot (để lịch sử không bị đổi khi user đổi info)
  Name: { type: String, required: true },
  Email: { type: String, required: true },
  PhoneNumber: { type: String, required: true },
  Address: { type: String, required: true },
  
  Status: { type: String, default: "Pending" }, // Thêm trạng thái đơn hàng
  
  Carts: [orderItemSchema] // Sử dụng schema con đã định nghĩa
});

const Order = model("Order", orderSchema);
export default Order;