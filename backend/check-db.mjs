import dotenv from 'dotenv';
dotenv.config();

const { connectDB, disconnectDB } = await import('./config/db.js');
await connectDB({ allowMemoryFallback: false });

const Product = (await import('./models/Product.js')).default;
const prods = await Product.find({}).select('_id sku name stock status price discountPrice').lean();
console.log(JSON.stringify(prods, null, 2));

await disconnectDB();
process.exit(0);
