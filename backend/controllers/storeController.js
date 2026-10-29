import StoreSetting from '../models/StoreSetting.js';

// @desc    Get public store settings and offline payment instructions
// @route   GET /api/store/settings
// @access  Public
export const getStoreSettings = async (req, res, next) => {
  try {
    let settings = await StoreSetting.findOne();
    if (!settings) {
      settings = await StoreSetting.create({});
    }

    res.status(200).json({
      success: true,
      settings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update store settings & offline payment details (Seller only)
// @route   PUT /api/store/settings
// @access  Private (Seller only)
export const updateStoreSettings = async (req, res, next) => {
  try {
    let settings = await StoreSetting.findOne();
    if (!settings) {
      settings = new StoreSetting(req.body);
    } else {
      Object.assign(settings, req.body);
    }

    await settings.save();

    res.status(200).json({
      success: true,
      message: 'Store settings and offline payment instructions updated successfully',
      settings
    });
  } catch (error) {
    next(error);
  }
};

