import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from "dotenv";
import { dbConnection } from './config/db.js';
import foodRouter from './routes/foodRoute.js';

dotenv.config();
const PORT = process.env.PORT || 4000;

// app setup
const app = express();
app.use(bodyParser.json());
app.use(cors());        
// middleware
app.use(express.json());
// app.use((req, res, next) => {    
//     console.log(`${req.method} request for '${req.url}'`);
//     next();
// });

// db connection

dbConnection();


// sample route
app.get('/', (req, res) => {    
    res.send('API is running!');
});

app.use('/api/food', foodRouter);

// start server
app.listen(PORT, () => {    
    console.log(`Server is running on port ${PORT}`);
});
