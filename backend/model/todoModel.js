const mongoose = require('mongoose');
const {Schema} = mongoose;

const todoSchema = new Schema({
    userId: { //user er id ta nibe jake todo assign kora hobe 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    text: {
        type: String,
        required: true,
    },
    mediaUrl: {
        type: String,
    },
    mediaType: {
        type: String,
        enum: ['image', 'video',null], // enum mane holo user ki upload korte chache sheta nirdharon kora
        default: null// jodi user kichu upload na kore tahole null thakbe
    },
},{ timestamps: true});// createdAt ar updatedAt auto create korbe

module.exports = mongoose.model('Todo', todoSchema);
