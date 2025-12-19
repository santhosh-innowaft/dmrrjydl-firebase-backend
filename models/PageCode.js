// import mongoose from "mongoose";

// const pageCodeSchema = new mongoose.Schema({
//     code: {
//         type: String,
//         required: true,
//         unique: true
//     }
// });

// const PageCode = mongoose.models.PageCode || mongoose.model("PageCode", pageCodeSchema);

// export { PageCode };


import { getFirestore } from "../config/firebaseConnection.js";




const COLLECTION_NAME="pageCode";



export const PageCode={
   async findOne(query){
        const db=getFirestore();
        const snapshots=await db.collection(COLLECTION_NAME).where("code","==",query.code).limit(1).get();
        if (snapshots.empty) {
            return null; 
        }
        const doc=snapshots.docs[0];
        return{
            id:doc.id,
            _id:doc.id,
            ...doc.data()
        }
    },
    async find(query={}){
        const db=getFirestore();

        const docRef=db.collection(COLLECTION_NAME);
        const snapshots=await docRef.get();
        if (snapshots.empty) {
            return []
        }

        return snapshots.docs.map(doc=>({
            id:doc.id,
            _id:doc.id,
            ...doc.data(),
        }))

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
    async create(data){
        const db=getFirestore();
        const docRef=await db.collection(COLLECTION_NAME).add(data);
        const doc=await docRef.get();
        return {
            id:doc.id,
            _id:doc.id,
            ...doc.data()
        }
    },
    
    async deleteMany(query = {}) {
        const db = getFirestore();
        const snapshot = await db.collection(COLLECTION_NAME).get();
        
        const batch = db.batch();
        snapshot.docs.forEach(doc => {
            batch.delete(doc.ref);
        });
        
        await batch.commit();
        return { deletedCount: snapshot.size };
    }


}

