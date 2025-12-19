import { AppError } from "../utils/AppError.js";
import { Notification } from "../models/Notification.js";
import { asyncHandler } from "../utils/asyncHanlder.js";

export const addNotification = async (req, res) => {
  const { text } = req.body;

  if (!text) {
    throw new AppError("Text is required", 400);
  }

  const newNotification = await Notification.create({
    text: text,
  });

  res.status(200).send({
    success: true,
    message: "New notification added",
  });
};

export const increaseNotificationCount = asyncHandler(async (req, res) => {
  const { id } = req.params; // expects /update-count/:id

  if (!id) {
    throw new AppError("Id is required", 400);
  }

  const updatedNotification = await Notification.findByIdAndUpdate(
    id,
    { $inc: { views: 1 } },
    { new: true } // return updated document
  );

  if (!updatedNotification) {
    throw new AppError("Notification not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Updated Successfully",
    notification: updatedNotification
  });
});

export const getLastNotification = asyncHandler(async (req, res, next) => {
  try {
    // Get the last added notification (most recent by createdAt)
    const lastNotification = await Notification.findOne();

    if (!lastNotification) {
      return res.status(200).json({
        success: true,
        message: "No notifications found",
        data: null
      });
    }

    res.status(200).json({
      success: true,
      message: "Last notification retrieved successfully",
      data: lastNotification
    });
  } catch (error) {
    next(error);
  }
});
