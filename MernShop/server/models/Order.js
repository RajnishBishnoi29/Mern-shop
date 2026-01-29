import mongoose from 'mongoose';


const orderSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
items: [
{
product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
qty: { type: Number, required: true, min: 1 },
priceAtPurchase: { type: Number, required: true, min: 0 }
}
],
total: { type: Number, required: true, min: 0 },
status: { type: String, enum: ['pending', 'paid', 'shipped', 'delivered'], default: 'pending' },
payment: {
method: { type: String, enum: ['cod', 'card', 'upi'], default: 'cod' },
paid: { type: Boolean, default: false },
transactionId: { type: String }
},
shippingAddress: {
name: String,
addressLine1: String,
city: String,
state: String,
postalCode: String,
country: String
}
}, { timestamps: true });


export default mongoose.model('Order', orderSchema);