import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { v2 as cloudinary } from 'cloudinary';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure Cloudinary if credentials are present
const isCloudinaryConfigured = () => {
  return (
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
};

const configureCloudinary = () => {
  if (!isCloudinaryConfigured()) return false;

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });

  return true;
};

// Local storage fallback configuration (must match the static folder in server.js)
const uploadsDir = path.join(__dirname, '..', 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadsDir);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueName = `abh-jewelry-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  }
});

// File filter to allow ANY image format (JPEG, PNG, WEBP, AVIF, GIF, SVG, BMP, HEIC, HEIF, TIFF, etc.)
const fileFilter = (req, file, cb) => {
  const isImageMime = file.mimetype && file.mimetype.toLowerCase().startsWith('image/');
  const imageExtRegex = /\.(jpe?g|png|webp|avif|gif|svg|bmp|tiff?|ico|heic|heif|jfif)$/i;
  const isImageExt = imageExtRegex.test(path.extname(file.originalname).toLowerCase());

  if (isImageMime || isImageExt) {
    return cb(null, true);
  }
  cb(new Error('Only image files (JPEG, PNG, WEBP, AVIF, GIF, SVG, BMP, HEIC, TIFF, etc.) are permitted!'));
};

export const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // 25MB limit to allow high-resolution smartphone & camera uploads
  fileFilter
});

// @desc    Upload product image (Seller only)
// @route   POST /api/upload
// @access  Private (Seller only)
export const handleUpload = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file uploaded'
      });
    }

    // If Cloudinary credentials are configured, upload to Cloudinary
    if (configureCloudinary()) {
      try {
        const uploadResult = await cloudinary.uploader.upload(req.file.path, {
          folder: 'adorne_by_heeba/products',
          transformation: [
            { width: 1200, height: 1200, crop: 'limit' },
            { quality: 'auto:good' },
            { fetch_format: 'auto' }
          ]
        });

        // Delete temporary local file
        fs.unlinkSync(req.file.path);

        return res.status(200).json({
          success: true,
          provider: 'cloudinary',
          url: uploadResult.secure_url,
          public_id: uploadResult.public_id,
          message: 'Image successfully uploaded to Cloudinary'
        });
      } catch (cloudErr) {
        console.warn('Cloudinary upload failed, falling back to local storage URL:', cloudErr.message);
      }
    }

    // Fallback: convert file to persistent Base64 Data URI so images never vanish
    // on ephemeral cloud hosts (Render, Heroku, etc.) and require no external storage setup.
    try {
      const fileBuffer = fs.readFileSync(req.file.path);
      const mime = req.file.mimetype || 'image/jpeg';
      const base64Uri = `data:${mime};base64,${fileBuffer.toString('base64')}`;

      // Clean up temporary local disk file
      try {
        fs.unlinkSync(req.file.path);
      } catch (_) {}

      return res.status(200).json({
        success: true,
        provider: 'embedded',
        url: base64Uri,
        public_id: req.file.filename,
        message: 'Image processed and securely embedded'
      });
    } catch (readErr) {
      console.warn('Failed to embed image as data URI, using server URL:', readErr.message);
      const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'https';
      const host = req.get('host');
      const absoluteUrl = `${protocol}://${host}/uploads/${req.file.filename}`;
      return res.status(200).json({
        success: true,
        provider: 'local',
        url: absoluteUrl,
        public_id: req.file.filename,
        message: 'Image saved to local storage'
      });
    }
  } catch (error) {
    next(error);
  }
};

