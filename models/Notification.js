// import mongoose from 'mongoose'


// const notificationSchema = new mongoose.Schema({
//     text: {
//         type: String,
//         required: true
//     },
//     views: {
//         type: Number,
//         default: 0
//     }
// }, {
//     timestamps: true // Adds createdAt and updatedAt fields
// })


// const Notification=mongoose.models.Notification||mongoose.model("Notification",notificationSchema);


// export {Notification}


import { getFirestore } from "../config/firebaseConnection.js";

const COLLECTION_NAME = 'notifications';

export const Notification = {
  // Create new notification
  create: async function(data) {
    const db = getFirestore();
    const docRef = await db.collection(COLLECTION_NAME).add({
      text: data.text,
      views: data.views || 0,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    const doc = await docRef.get();
    
    return {
      id: doc.id,
      _id: doc.id,
      ...doc.data()
    };
  },

  // Find one (for getting last notification)
  findOne: async function(query = {}) {
    const db = getFirestore();
    let queryRef = db.collection(COLLECTION_NAME)
      .orderBy('createdAt', 'desc')
      .limit(1);
    
    const snapshot = await queryRef.get();
    
    if (snapshot.empty) {
      return null;
    }
    
    const doc = snapshot.docs[0];
    return {
      id: doc.id,
      _id: doc.id,
      ...doc.data()
    };
  },

  // Find by ID and update
  findByIdAndUpdate: async function(id, updateData, options = {}) {
    const db = getFirestore();
    const docRef = db.collection(COLLECTION_NAME).doc(id);
    
    // Get current data
    const doc = await docRef.get();
    if (!doc.exists) {
      return null;
    }
    
    const currentData = doc.data();
    let newData = { ...currentData };
    
    // Handle $inc operator (for incrementing views)
    if (updateData.$inc) {
      newData.views = (currentData.views || 0) + (updateData.$inc.views || 0);
    } else {
      // Regular update - merge with existing data
      newData = {
        ...currentData,
        ...updateData
      };
    }
    
    // Always update updatedAt timestamp
    newData.updatedAt = new Date();
    
    await docRef.update(newData);
    
    // Return updated document if new: true
    if (options.new) {
      const updatedDoc = await docRef.get();
      return {
        id: updatedDoc.id,
        _id: updatedDoc.id,
        ...updatedDoc.data()
      };
    }
    
    return {
      id: doc.id,
      _id: doc.id,
      ...currentData
    };
  }
};