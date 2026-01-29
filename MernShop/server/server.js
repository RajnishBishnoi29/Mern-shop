import express from 'express';
import cors from 'cors';
import 'dotenv/config' ;
import cookieParser from 'cookie-parser';
import connectDB from './config/mongodb.js'; 
import authRouter from './routes/authRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import productRouter from './routes/productRoutes.js';
import cartRouter from './routes/cartRoutes.js';
import imagekitRouter from './routes/imagekitRoutes.js';
import banner from './routes/bannerRoutes.js' ;
import coupon from './routes/couponRoutes.js' ;
import userRoutes from './routes/userRoutes.js' ;
import adminRoutes from './routes/adminRoutes.js' ;


const app = express () ;

const allowedOrigins = [
  "https://mern-shop-7h5x.vercel.app",
  "http://localhost:5173" // for local dev
];



connectDB() ;


app.use(express.json()) ;
app.use(cookieParser()) ;
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
}));

app.get('/', (req,res) => res.send("API working")) ;
app.use('/api/auth', authRouter)
app.use('/api/product', productRouter)
app.use('/api/order', orderRouter)
app.use('/api/cart', cartRouter)
app.use('/api/imagekit', imagekitRouter) ;
app.use("/api/user", userRoutes);
app.use("/api/coupons", coupon);
app.use("/api/banner", banner);
app.use("/api/admin", adminRoutes);

if(process.env.NODE_ENV !== 'production'){  
const port = process.env.PORT  || 5000   
app.listen(port, ()=> console.log(`Server started on PORT: ${port}`))
}

//export server for vercel
export default app ;