require('dotenv').config();
const express = require('express');
const app = express();
const databaseConfig = require('./config/databaseConfig');
const authRoutes = require('./routes/authRoutes');
const todoRoutes = require('./routes/todoRoutes');
const healthRoutes = require('./routes/healthRouth');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const { rateLimit } = require('express-rate-limit');

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers.
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	message: { error: 'Too many requests, please try again later.' },
})

databaseConfig();// database connect kora holo (1st step)
app.use(cors({
    origin: 'http://localhost:5173', //frontend er url
    credentials: true, //cookie permission er jonno
}))
app.use(express.json());// json data accept korar jonno (2nd step)
app.use('/uploads', express.static('uploads')); //uploads folder a kaw hit korle shekhane je chobi gula ase shegula dekhabe
app.use(limiter)

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'MERN Stack Todo App ',
            version: '1.0.0',
            description: 'This is the fullstack todo app'
        },
        servers:[
            {
                url: 'http://localhost:8000/api'
            }
        ]
    },
    apis: ['./routes/*.js'] // je route gulo asey shegula theke documentation nibe
}



const swaggerSpec = swaggerJsdoc(swaggerOptions);// swaggerSpec e swaggerDoc toiri hobe swaggerOPtion er upor base kore
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec)); // ay route a gele swagger ui ta serve korbe ar setup korbe swaggerSpec diye
//http://localhost:8000/api-docs/




app.use('/api/auth', authRoutes); //ay route a ashar pore authRoutes a jabe tarpor dekbe kon route a jete hobe registration naki login (3rd step)
app.use('/api/todo', todoRoutes); 
app.use('/api/check', healthRoutes); 

app.listen(8000, () => {
    console.log('Server is running on port 8000');
});