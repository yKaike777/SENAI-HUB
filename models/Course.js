const mongoose = require('mongoose');

// ESQUEMA DO CURSO
const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    workload: {
        type: Number,
        required: true
    },
});

module.exports = mongoose.model('Course', courseSchema);
