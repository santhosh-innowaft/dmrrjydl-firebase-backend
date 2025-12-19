import express from 'express';
import { asyncHandler } from '../utils/asyncHanlder.js';
import { addNotification, increaseNotificationCount, getLastNotification } from '../controllers/notificationController.js';

const notificationRoute = express.Router();

notificationRoute.post('/add-notification', asyncHandler(addNotification));
notificationRoute.post('/update-count/:id', asyncHandler(increaseNotificationCount));
notificationRoute.get('/last-notification', asyncHandler(getLastNotification));

export { notificationRoute };