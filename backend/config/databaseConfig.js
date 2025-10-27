const mongoose = require('mongoose');
let databaseConfig = () => {
    mongoose.connect(process.env.Mongo_URL).then(() => {
    console.log('Database connected');
}).catch((err) => {
    console.log('Database connection error:' + err);
});
}
module.exports = databaseConfig;