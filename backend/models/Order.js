import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1']
  },
  size: {
    type: String,
    default: 'Standard'
  },
  image: {
    type: String,
    default: ''
  }
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    items: [orderItemSchema],
    subtotal: {
      type: Number,
      required: true,
      min: 0
    },
    shippingFee: {
      type: Number,
      default: 2500,
      min: 0
    },
    total: {
      type: Number,
      required: true,
      min: 0
    },
    shippingAddress: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      notes: { type: String, default: '' }
    },
    paymentMethod: {
      type: String,
      default: 'offline_bank_transfer',
      enum: ['offline_bank_transfer']
    },
    offlinePaymentDetails: {
      bankName: { type: String, default: 'Guaranty Trust Bank (GTBank)' },
      accountNumber: { type: String, default: '0123456789' },
      accountName: { type: String, default: 'ADORNE BY HEEBA' },
      instructions: {
        type: String,
        default: 'Please transfer the exact total amount to the account details above using your Order Number as payment reference/memo. Once transferred, our team will verify the payment before dispatch.'
      },
      paymentReference: { type: String }
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'verified', 'failed'],
      default: 'pending'
    },
    fulfillmentStatus: {
      type: String,
      enum: ['processing', 'shipped', 'delivered', 'cancelled'],
      default: 'processing'
    },
    paymentNotes: {
      type: String,
      default: ''
    },
    verifiedAt: {
      type: Date
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    trackingNumber: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ paymentStatus: 1, fulfillmentStatus: 1 });

const Order = mongoose.model('Order', orderSchema);
export default Order;

