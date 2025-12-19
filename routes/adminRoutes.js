import express from 'express';
import { asyncHandler } from '../utils/asyncHanlder.js';
import { adminLogin } from '../controllers/adminController.js';
import { uploadPageData, getPagesDataByPageCode, getPdfByLinkText, deletePagesData, getAllPagesData } from '../controllers/pagesDataController.js';
import { upload } from '../config/upload.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const adminRouter = express.Router();

// Public route - no auth required
adminRouter.post('/admin-login', asyncHandler(adminLogin));

// Protected routes - require authentication
adminRouter.post('/upload-page-data', authenticate, upload.single('file'), asyncHandler(uploadPageData));

// Get all pages data by pageCode (you can make this public or protected)
adminRouter.get('/pages-data', asyncHandler(getPagesDataByPageCode));

// Get all pages data for all page codes at once
adminRouter.get('/pages-data/all', asyncHandler(getAllPagesData));

// Get PDF file by linkText (you can make this public or protected)
adminRouter.get('/pdf/:linkText', asyncHandler(getPdfByLinkText));

// Delete pages data by ID (protected route)
adminRouter.delete('/pages-data/:id', authenticate, asyncHandler(deletePagesData));

export { adminRouter };