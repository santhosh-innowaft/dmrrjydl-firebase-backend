import multer from 'multer';
import { AppError } from '../utils/AppError.js';

// Use memory storage to get file buffer for Firebase Storage
const storage = multer.memoryStorage();

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    // Accept any file type
    cb(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

export { upload };
