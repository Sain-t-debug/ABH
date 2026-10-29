import mongoose from 'mongoose';

const storeSettingSchema = new mongoose.Schema(
  {
    storeName: {
      type: String,
      default: 'ADORNE BY HEEBA'
    },
    tagline: {
      type: String,
      default: 'Elegant Accessories for Every You'
    },
    supportingText: {
      type: String,
      default:
        'Timeless pieces that add a touch of elegance to your everyday and special moments.'
    },
    contactEmail: {
      type: String,
      default: 'concierge@adornebyheeba.com'
    },
    contactPhone: {
      type: String,
      default: '+234 (0) 812 345 6789'
    },
    whatsappNumber: {
      type: String,
      default: '+2348123456789'
    },
    instagramHandle: {
      type: String,
      default: '@adornebyheeba'
    },
    address: {
      type: String,
      default: 'Victoria Island Boutique, Lagos, Nigeria'
    },
    offlinePaymentConfig: {
      bankName: {
        type: String,
        default: 'Guaranty Trust Bank (GTBank)'
      },
      accountNumber: {
        type: String,
        default: '0123456789'
      },
      accountName: {
        type: String,
        default: 'ADORNE BY HEEBA ENTERPRISES'
      },
      instructions: {
        type: String,
        default:
          'Please make a direct bank transfer or instant deposit to the account details provided. Use your generated Order Reference as the payment memo/remark. Once transferred, our team will review the transaction and immediately approve your order for white-glove dispatch.'
      }
    },
    announcementBar: {
      type: String,
      default: '✨ Complimentary Luxury Gift Packaging on All Orders | Secure Bank Transfer'
    },
    announcementActive: {
      type: Boolean,
      default: true
    },
    standardShippingFee: {
      type: Number,
      default: 2500
    },
    freeShippingThreshold: {
      type: Number,
      default: 100000
    }
  },
  {
    timestamps: true
  }
);

const StoreSetting = mongoose.model('StoreSetting', storeSettingSchema);
export default StoreSetting;

