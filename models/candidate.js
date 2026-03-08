const mongoose = require('mongoose');
//const bcrypt = require('bcrypt')

// Define the Person schema
const candidataSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    party:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    voters:[
        {
            user:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"User",
                required:true
            },
            votedId:{
                type:Date,
                default:Date.now(),

            }
        }
    ],
    voteCount:{
        type:Number,
        default:0
    }
    
});


const Candidate = mongoose.model('Candidate', candidataSchema);
module.exports = Candidate;