// import mongoose from "mongoose";



// const pagesDataSchema = new mongoose.Schema({
//     pageCodeId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'PageCode',
//         required: true
//     },
//     heading: String,
//     linkText: String
// })



// const PagesData=mongoose.models.PagesData||mongoose.model("PagesData",pagesDataSchema);


// export {PagesData}

import { getFirestore } from "../config/firebaseConnection.js";


const COLLECTION_NAME = "PagesData";

export const PagesData = {
    async create(data) {
        const db = getFirestore();
        const docRef = await db.collection(COLLECTION_NAME).add({
            ...data,
            createdAt: new Date(),
            updatedAt: new Date()
        });
        const doc = await docRef.get();

        return {
            id: doc.id,
            _id: doc.id,
            ...doc.data()
        }


    },
    async find(query) {
        const db = getFirestore();
        let queryRef = db.collection(COLLECTION_NAME);

        // If pageCodeId is provided (single value)
        if (query.pageCodeId && !Array.isArray(query.pageCodeId)) {
            queryRef = queryRef.where('pageCodeId', '==', query.pageCodeId);
        }

        const snapshot = await queryRef.get();
        let results = snapshot.docs.map(doc => ({
            id: doc.id,
            _id: doc.id,
            ...doc.data()
        }));

        // If pageCodeId is an array (for $in query equivalent)
        if (query.pageCodeId && Array.isArray(query.pageCodeId)) {
            results = results.filter(item => query.pageCodeId.includes(item.pageCodeId));
        }

        // Sort by createdAt descending (newest first)
        results.sort((a, b) => {
            const aTime = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.getTime ? a.createdAt.getTime() : 0);
            const bTime = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.getTime ? b.createdAt.getTime() : 0);
            return bTime - aTime;
        });

        return results;
    },
    async findOne(query){
        const db=getFirestore();
        const snapshot=await db.collection(COLLECTION_NAME).where("linkText","==",query.linkText).limit(1).get();
        if (snapshot.empty) {
            return null;
            
        }
        const doc=snapshot.docs[0];
        return{
            id:doc.id,
            _id:doc.id,
            ...doc.data()
        }

    },
    async findById(id){
        const db=getFirestore();
        const doc=await db.collection(COLLECTION_NAME).doc(id).get();
        if (!doc.exists) {
            return null;
            
        }
        return {
            id:doc.id,
            _id:doc.id,
            ...doc.data()
        }
    },
    async findByIdAndDelete(id){
        const db=getFirestore();
        await db.collection(COLLECTION_NAME).doc(id).delete();
        return true
    }
}