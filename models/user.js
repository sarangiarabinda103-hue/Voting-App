const mongoose = require('mongoose');
const bcrypt = require('bcrypt')


// Define the Person schema
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String
    },
    mobile: {
        type: String
    },
    address: {
        type: String,
        required: true
    },
    adharCardNumber: {
        type: Number,
        required: true,
        unqiue: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['voter', 'admin'],
        default: 'voter'
    },
    isVoted: {
        type: Boolean,
        default: false
    }
});


userSchema .pre('save', async function() { 
    const person = this;

    if (!person.isModified('password')) return; // Just return, don't call next()

    try {
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(person.password, salt);
        person.password = hashPassword;
        // No next() call needed here
    } catch (error) {
        throw error; // Throwing the error will stop the save process
    }
});

// 2. Use a regular function here as well
userSchema .methods.comparePassword = async function(candidatePassword) {
    try {
        // 'this.password' refers to the hashed password in the DB
        const isMatch = await bcrypt.compare(candidatePassword, this.password);
        return isMatch;
    } catch (error) {
        throw error;
    }
};


const User = mongoose.model('User', userSchema);
module.exports = User;