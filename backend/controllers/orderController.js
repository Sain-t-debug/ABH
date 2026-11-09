import Order from '../models/Order.js';
import Product from '../models/Product.js';
import StoreSetting from '../models/StoreSetting.js';

// Escape user input before using it inside a MongoDB regex
const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Restore stock reserved during a failed checkout. The array is cleared first
// so a rollback can never be applied twice.
const restoreReservedStock = async (reserved) => {
  const pending = [...reserved];
  reserved.length = 0;

  for (const item of pending) {
    try {
      await Product.findByIdAndUpdate(item.id, { $inc: { stock: item.qty } });
    } catch (error) {
      console.error(
        `Failed to restore stock for product ${item.id}: ${error.message}`
      );
    }
  }
};

const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

// @desc    Create a new order with backend-verified pricing and atomic stock deduction
// @route   POST /api/orders
// @access  Private (Customer or Seller)
export const createOrder = async (req, res, next) => {
  const modifiedProducts = [];
  let orderCreated = false;

  try {
    const { items, shippingAddress } = req.body;

    // 1. Validate delivery information
    if (
      !shippingAddress ||
      !isNonEmptyString(shippingAddress.fullName) ||
      !isNonEmptyString(shippingAddress.phone) ||
      !isNonEmptyString(shippingAddress.street) ||
      !isNonEmptyString(shippingAddress.city) ||
      !isNonEmptyString(shippingAddress.state)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide complete delivery details (Full name, phone, address, city, state)'
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item'
      });
    }

    // 2. Fetch Store Settings for offline payment details & shipping rules
    let storeSettings = await StoreSetting.findOne();
    if (!storeSettings) {
      storeSettings = await StoreSetting.create({});
    }

    // 3. Process items and verify pricing / stock from database
    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const productId = item.product || item.productId || item._id;
      const quantity = parseInt(item.quantity, 10);

      if (
        !productId ||
        !/^[0-9a-fA-F]{24}$/.test(String(productId)) ||
        isNaN(quantity) ||
        quantity <= 0
      ) {
        await restoreReservedStock(modifiedProducts);
        return res.status(400).json({
          success: false,
          message: 'Invalid product or quantity specified'
        });
      }

      // Find product in DB
      const product = await Product.findById(productId);
      if (!product) {
        await restoreReservedStock(modifiedProducts);
        return res.status(404).json({
          success: false,
          message: `Product not found for item with ID: ${productId}`
        });
      }

      if (product.status !== 'published') {
        await restoreReservedStock(modifiedProducts);
        return res.status(400).json({
          success: false,
          message: `Product "${product.name}" is no longer available for purchase.`
        });
      }

      // Check stock
      if (product.stock < quantity) {
        await restoreReservedStock(modifiedProducts);
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${product.name}". Only ${product.stock} left in boutique.`
        });
      }

      // Atomic stock deduction to prevent overselling
      const updatedProduct = await Product.findOneAndUpdate(
        { _id: productId, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true }
      );

      if (!updatedProduct) {
        // Rollback previous deductions if any in this loop
        await restoreReservedStock(modifiedProducts);
        return res.status(400).json({
          success: false,
          message: `Could not reserve stock for "${product.name}". It may have just sold out.`
        });
      }

      modifiedProducts.push({ id: productId, qty: quantity });

      // Determine item price strictly from database
      const itemPrice = product.discountPrice > 0 && product.discountPrice < product.price
        ? product.discountPrice
        : product.price;

      const itemTotal = itemPrice * quantity;
      subtotal += itemTotal;

      const primaryImage = product.images?.[0]?.url || '';

      orderItems.push({
        product: product._id,
        name: product.name,
        price: itemPrice,
        quantity,
        size: item.size || 'Standard',
        image: primaryImage
      });
    }

    // 4. Calculate shipping fee
    let shippingFee = storeSettings.standardShippingFee || 2500;
    if (storeSettings.freeShippingThreshold && subtotal >= storeSettings.freeShippingThreshold) {
      shippingFee = 0;
    }
    const total = subtotal + shippingFee;

    // 5. Generate human-readable unique order reference
    const timestampPart = Date.now().toString().slice(-6);
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ABH-${timestampPart}-${randomPart}`;

    // 6. Build offline bank transfer instructions
    const offlineConfig = storeSettings.offlinePaymentConfig || {};
    const offlinePaymentDetails = {
      bankName: offlineConfig.bankName || '',
      accountNumber: offlineConfig.accountNumber || '',
      accountName: offlineConfig.accountName || '',
      instructions: offlineConfig.instructions || '',
      paymentReference: orderNumber
    };

    // 7. Create Order in pending-payment status
    const order = await Order.create({
      orderNumber,
      customer: req.user._id,
      items: orderItems,
      subtotal,
      shippingFee,
      total,
      shippingAddress: {
        fullName: shippingAddress.fullName.trim(),
        email: isNonEmptyString(shippingAddress.email)
          ? shippingAddress.email.trim()
          : req.user.email,
        phone: shippingAddress.phone.trim(),
        street: shippingAddress.street.trim(),
        city: shippingAddress.city.trim(),
        state: shippingAddress.state.trim(),
        notes: isNonEmptyString(shippingAddress.notes)
          ? shippingAddress.notes.trim()
          : ''
      },
      paymentMethod: 'offline_bank_transfer',
      offlinePaymentDetails,
      paymentStatus: 'pending',
      fulfillmentStatus: 'processing'
    });

    orderCreated = true;

    res.status(201).json({
      success: true,
      message: 'Order created successfully. Please complete offline bank transfer to finalize.',
      order
    });
  } catch (error) {
    // If anything failed after stock was reserved, put it back so a failed
    // checkout never leaks inventory.
    if (!orderCreated) {
      await restoreReservedStock(modifiedProducts);
    }
    next(error);
  }
};

// @desc    Get order history for authenticated customer
// @route   GET /api/orders/my-orders
// @access  Private (Customer)
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order details by ID or orderNumber
// @route   GET /api/orders/:idOrNumber
// @access  Private (Customer owner or Seller)
export const getOrderById = async (req, res, next) => {
  try {
    const { idOrNumber } = req.params;

    let order;
    if (idOrNumber.match(/^[0-9a-fA-F]{24}$/)) {
      order = await Order.findById(idOrNumber).populate('customer', 'name email phone');
    } else {
      order = await Order.findOne({ orderNumber: idOrNumber }).populate('customer', 'name email phone');
    }

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Security rule: Only the customer who placed the order or the seller can view it
    const customerId = order.customer?._id
      ? order.customer._id.toString()
      : order.customer?.toString();

    if (
      req.user.role !== 'seller' &&
      customerId !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: You do not have permission to view this order'
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    next(error);
  }
};

// ----------------- SELLER ONLY CONTROLLERS -----------------

// @desc    Get all orders with filtering and statistics (Seller only)
// @route   GET /api/orders/seller/all
// @access  Private (Seller only)
export const getSellerOrders = async (req, res, next) => {
  try {
    const { paymentStatus, fulfillmentStatus, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (paymentStatus && paymentStatus !== 'all') {
      query.paymentStatus = paymentStatus;
    }
    if (fulfillmentStatus && fulfillmentStatus !== 'all') {
      query.fulfillmentStatus = fulfillmentStatus;
    }
    if (search) {
      const safeSearch = escapeRegex(search);
      query.$or = [
        { orderNumber: { $regex: safeSearch, $options: 'i' } },
        { 'shippingAddress.fullName': { $regex: safeSearch, $options: 'i' } },
        { 'shippingAddress.phone': { $regex: safeSearch, $options: 'i' } }
      ];
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 20;
    const skip = (pageNum - 1) * limitNum;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .populate('customer', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    // High level metrics
    const pendingPaymentsCount = await Order.countDocuments({ paymentStatus: 'pending' });
    const verifiedRevenueAgg = await Order.aggregate([
      { $match: { paymentStatus: 'verified' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);
    const totalVerifiedRevenue = verifiedRevenueAgg[0]?.total || 0;

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      pendingPaymentsCount,
      totalVerifiedRevenue,
      orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Manually verify customer's offline bank payment (Seller only)
// @route   PATCH /api/orders/:id/verify-payment
// @access  Private (Seller only)
export const verifyPayment = async (req, res, next) => {
  try {
    const { paymentNotes } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    order.paymentStatus = 'verified';
    order.verifiedAt = new Date();
    order.verifiedBy = req.user._id;
    if (paymentNotes) {
      order.paymentNotes = paymentNotes;
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: `Offline payment for order ${order.orderNumber} successfully verified!`,
      order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update fulfillment status of an order (Seller only)
// @route   PATCH /api/orders/:id/fulfillment
// @access  Private (Seller only)
export const updateFulfillmentStatus = async (req, res, next) => {
  try {
    const { fulfillmentStatus, trackingNumber } = req.body;
    const validStatuses = ['processing', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(fulfillmentStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid fulfillment status. Must be processing, shipped, delivered, or cancelled'
      });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Once cancelled, the stock has already been returned. Reopening the order
    // would let a second cancellation inflate inventory.
    if (order.fulfillmentStatus === 'cancelled' && fulfillmentStatus !== 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'A cancelled order cannot be reopened. Please create a new order instead.'
      });
    }

    // If changing to 'cancelled' and wasn't already cancelled, restore inventory
    if (fulfillmentStatus === 'cancelled' && order.fulfillmentStatus !== 'cancelled') {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }

    order.fulfillmentStatus = fulfillmentStatus;
    if (trackingNumber) {
      order.trackingNumber = trackingNumber;
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: `Order fulfillment status updated to ${fulfillmentStatus}`,
      order
    });
  } catch (error) {
    next(error);
  }
};

