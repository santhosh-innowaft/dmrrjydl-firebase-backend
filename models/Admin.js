import { getFirestore } from '../config/firebaseConnection.js';




const COLLECTION_NAME="admin";


export const Admin={
    async findOne(query){
        const db=getFirestore();
        const snapshot=await db.collection(COLLECTION_NAME).where("userName","==",query.userName).get();
        if (snapshot.empty) {
            return null;
            
        }
        const doc=snapshot.docs[0];
        return {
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

    async create(data){
        const db=getFirestore();
        const docRef=await db.collection(COLLECTION_NAME).add(data);
        const doc=await docRef.get();

        return {
            id:doc.id,
            _id:doc.id,
            ...doc.data()
        }
    }
}