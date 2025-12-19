import { PagesData } from "../models/PagesData.js";
import { PageCode } from "../models/PageCode.js";
import { AppError } from "../utils/AppError.js";
import { getStorage } from "../config/firebaseConnection.js";

export const uploadPageData = async (req, res, next) => {
  try {
    const { pageCode, heading } = req.body;
    const file = req.file;

    // Validation
    if (!pageCode) {
      throw new AppError("pageCode is required", 400);
    }

    if (!heading) {
      throw new AppError("Heading is required", 400);
    }

    if (!file) {
      throw new AppError("File is required", 400);
    }

    // Find PageCode by code
    const pageCodeDoc = await PageCode.findOne({ code: pageCode });

    if (!pageCodeDoc) {
      throw new AppError(`PageCode '${pageCode}' not found`, 404);
    }

    // Upload file to Firebase Storage
    const storage = getStorage();
    const bucket = storage.bucket();
    const fileName = `${Date.now()}-${file.originalname}`;
    const fileUpload = bucket.file(`files/${fileName}`);

    // Upload file buffer to Firebase Storage
    await fileUpload.save(file.buffer, {
      metadata: {
        contentType: file.mimetype,
      },
    });

    // Make file publicly accessible (or you can use signed URLs)
    await fileUpload.makePublic();

    // Get public URL
    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileUpload.name}`;

    // Create PagesData with Firebase Storage URL
    const newPageData = await PagesData.create({
      pageCodeId: pageCodeDoc._id || pageCodeDoc.id,
      heading,
      linkText: fileName, // Store filename for reference
      fileUrl: publicUrl // Store Firebase Storage URL
    });

    // Manually populate pageCodeId for response
    const populatedData = {
      ...newPageData,
      pageCodeId: {
        _id: pageCodeDoc._id || pageCodeDoc.id,
        id: pageCodeDoc.id || pageCodeDoc._id,
        code: pageCodeDoc.code
      }
    };

    res.status(201).json({
      success: true,
      message: "Page data uploaded successfully",
      data: populatedData
    });
  } catch (error) {
    next(error);
  }
};

export const getPagesDataByPageCode = async (req, res, next) => {
  try {
    const { pageCode } = req.query;

    if (!pageCode) {
      throw new AppError("pageCode is required", 400);
    }

    // Find PageCode by code
    const pageCodeDoc = await PageCode.findOne({ code: pageCode });

    if (!pageCodeDoc) {
      throw new AppError(`PageCode '${pageCode}' not found`, 404);
    }

    // Get all PagesData with this pageCodeId
    const pagesData = await PagesData.find({ 
      pageCodeId: pageCodeDoc._id || pageCodeDoc.id 
    });

    // Manually populate pageCodeId
    const populatedData = pagesData.map(item => ({
      ...item,
      pageCodeId: {
        _id: pageCodeDoc._id || pageCodeDoc.id,
        id: pageCodeDoc.id || pageCodeDoc._id,
        code: pageCodeDoc.code
      }
    }));

    res.status(200).json({
      success: true,
      message: `Found ${populatedData.length} documents for pageCode '${pageCode}'`,
      data: populatedData,
      count: populatedData.length
    });
  } catch (error) {
    next(error);
  }
};

export const getPdfByLinkText = async (req, res, next) => {
  try {
    let { linkText } = req.params;

    if (!linkText) {
      throw new AppError("linkText is required", 400);
    }

    // Decode URL-encoded filename
    linkText = decodeURIComponent(linkText);

    // Verify the file exists in database
    const pageData = await PagesData.findOne({ linkText });
    
    if (!pageData) {
      throw new AppError("File not found in database", 404);
    }

    // Get file from Firebase Storage
    const storage = getStorage();
    const bucket = storage.bucket();
    const file = bucket.file(`files/${linkText}`);

    // Check if file exists
    const [exists] = await file.exists();
    if (!exists) {
      throw new AppError("File not found in storage", 404);
    }

    // Get file metadata to determine content type
    const [metadata] = await file.getMetadata();
    const contentType = metadata.contentType || 'application/octet-stream';

    // Get file as stream
    const [fileBuffer] = await file.download();

    // Set headers for file download/view
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `inline; filename="${linkText}"`);

    // Send the file
    res.send(fileBuffer);
  } catch (error) {
    next(error);
  }
};

export const getAllPagesData = async (req, res, next) => {
  try {
    // Get all page codes
    const pageCodes = await PageCode.find({});
    
    // Get all page code IDs
    const pageCodeIds = pageCodes.map(pc => pc._id || pc.id);
    
    // Get all pages data for these pageCodeIds
    const allPagesData = await PagesData.find({ pageCodeId: pageCodeIds });

    // Create a map of pageCodeId to pageCode for quick lookup
    const pageCodeMap = {};
    pageCodes.forEach(pc => {
      const id = pc._id || pc.id;
      pageCodeMap[id] = pc.code;
    });

    // Add branch/pageCode to each data item and populate pageCodeId
    const dataWithBranch = allPagesData.map(item => {
      const pageCodeId = item.pageCodeId;
      const pageCode = pageCodes.find(pc => (pc._id || pc.id) === pageCodeId);
      
      return {
        ...item,
        branch: pageCodeMap[pageCodeId] || 'unknown',
        pageCodeId: pageCode ? {
          _id: pageCode._id || pageCode.id,
          id: pageCode.id || pageCode._id,
          code: pageCode.code
        } : null
      };
    });

    res.status(200).json({
      success: true,
      message: `Found ${dataWithBranch.length} documents across all page codes`,
      data: dataWithBranch,
      count: dataWithBranch.length
    });
  } catch (error) {
    next(error);
  }
};

export const deletePagesData = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new AppError("ID is required", 400);
    }

    // Find the page data
    const pageData = await PagesData.findById(id);
    
    if (!pageData) {
      throw new AppError("Page data not found", 404);
    }

    // Delete file from Firebase Storage
    if (pageData.linkText) {
      try {
        const storage = getStorage();
        const bucket = storage.bucket();
        const file = bucket.file(`files/${pageData.linkText}`);
        const [exists] = await file.exists();
        
        if (exists) {
          await file.delete();
        }
      } catch (fileError) {
        console.error("Error deleting file from storage:", fileError);
        // Continue with database deletion even if file deletion fails
      }
    }

    // Delete from database
    await PagesData.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Page data deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
