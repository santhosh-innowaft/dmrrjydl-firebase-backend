import app from './app.js';
import dotenv from 'dotenv';
import { firebaseConnection } from './config/firebaseConnection.js';

dotenv.config();
const PORT=process.env.PORT||4000
firebaseConnection().then(()=>app.listen(4000,()=>console.log(`server running at http://localhost:${PORT}`))).catch(e=>console.log(e))

// const connectDBOnce = async () => {
//   if (mongoose.connection.readyState === 0) {
//     try {
//       await dbConnection();
//     } catch (error) {
//       console.error('Database connection error:', error);
//       throw error;
//     }
//   }
// };

// // Serverless function handler for Vercel
// export default async function handler(req, res) {
//   try {
//     await connectDBOnce();
//     return app(req, res);
//   } catch (error) {
//     console.error('Handler error:', error);
//     if (!res.headersSent) {
//       return res.status(500).json({ 
//         error: 'Internal server error',
//         message: error.message 
//       });
//     }
//   }
// }

// // For local development
// if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
//   dbConnection().then(() => {
//     app.listen(env.PORT, () => console.log(`API running on :${env.PORT}`));
//   }).catch((error) => {
//     console.error('Failed to start server:', error);
//     process.exit(1);
//   });
// }