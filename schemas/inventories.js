const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: true,
        unique: true
    },
    stock: {
        type: Number,
        default: 0,
        min: [0, 'Stock không được nhỏ hơn 0']
    },
    reserved: {
        type: Number,
        default: 0,
        min: [0, 'Reserved không được nhỏ hơn 0']
    },
    soldCount: {
        type: Number,
        default: 0,
        min: [0, 'SoldCount không được nhỏ hơn 0']
    }
}, { timestamps: true });

module.exports = mongoose.model('inventory', inventorySchema);