import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import { connectDB, disconnectDB } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const provisionSeller = async () => {
  try {
    console.log('--- ADORNE BY HEEBA: Sole Seller Provisioning Script ---');

    // Provisioning into an ephemeral in-memory database would not affect the
    // database used by the running API, so require a persistent instance.
    await connectDB({ allowMemoryFallback: false });

    const sellerEmail = process.env.SELLER_EMAIL || 'heeba@adornebyheeba.com';
    const sellerPassword = process.env.SELLER_PASSWORD || 'HeebaJewelry2026!';
    const sellerName = process.env.SELLER_NAME || 'Heeba (Store Owner)';
    const sellerPhone = process.env.SELLER_PHONE || '+234 812 345 6789';

    if (!sellerEmail || !sellerPassword) {
      console.error('Error: SELLER_EMAIL and SELLER_PASSWORD must be configured in .env or passed as environment variables.');
      process.exit(1);
    }

    let existingSeller = await User.findOne({ email: sellerEmail.toLowerCase().trim() });

    if (existingSeller) {
      existingSeller.role = 'seller';
      existingSeller.name = sellerName;
      existingSeller.phone = sellerPhone;
      existingSeller.password = sellerPassword; // pre-save hook will hash it
      await existingSeller.save();
      console.log(`\nAuthorized seller account for "${sellerEmail}" has been updated and granted "seller" role.`);
    } else {
      await User.create({
        name: sellerName,
        email: sellerEmail.toLowerCase().trim(),
        password: sellerPassword,
        role: 'seller', // Sole authorized administrative seller
        phone: sellerPhone,
        shippingAddress: {
          street: 'Victoria Island Boutique',
          city: 'Lagos',
          state: 'Lagos',
          country: 'Nigeria'
        }
      });
      console.log(`\nSuccessfully provisioned authorized seller account for: ${sellerEmail}`);
    }

    console.log(`Role assigned: "seller"`);
    console.log(`Security note: Public registration cannot assign the seller role. This CLI script is the sole authorized provisioning route.`);
    console.log('------------------------------------------------------------');

    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error('Error provisioning seller:', error);
    process.exit(1);
  }
};

provisionSeller();

