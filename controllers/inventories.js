const Inventory = require('../schemas/inventories');

// Lấy tất cả inventory và join với product
exports.getAll = async (req, res) => {
    try {
        const inventories = await Inventory.find().populate('product');
        res.status(200).json(inventories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Lấy inventory theo ID và join với product
exports.getById = async (req, res) => {
    try {
        const inventory = await Inventory.findById(req.params.id).populate('product');
        if (!inventory) return res.status(404).json({ message: "Không tìm thấy Inventory" });
        res.status(200).json(inventory);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add stock: Tăng stock
exports.addStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        if (!quantity || quantity <= 0) {
            return res.status(400).json({ message: "Quantity phải là một số dương." });
        }
        
        const inventory = await Inventory.findOneAndUpdate(
            { product: product },
            { $inc: { stock: quantity } },
            { new: true, runValidators: true }
        );
        
        if (!inventory) return res.status(404).json({ message: "Không tìm thấy Inventory cho product này" });
        res.status(200).json({ message: "Đã tăng stock", inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Remove stock: Giảm stock
exports.removeStock = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        if (!quantity || quantity <= 0) {
            return res.status(400).json({ message: "Quantity phải là một số dương." });
        }
        const inventory = await Inventory.findOneAndUpdate(
            { product: product, stock: { $gte: quantity } },
            { $inc: { stock: -quantity } },
            { new: true, runValidators: true }
        );
        if (!inventory) return res.status(400).json({ message: "Inventory không tồn tại hoặc không đủ stock" });
        res.status(200).json({ message: "Đã giảm stock", inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Reservation: Giảm stock, tăng reserved
exports.reservation = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        if (!quantity || quantity <= 0) {
            return res.status(400).json({ message: "Quantity phải là một số dương." });
        }
        const inventory = await Inventory.findOneAndUpdate(
            { product: product, stock: { $gte: quantity } },
            { $inc: { stock: -quantity, reserved: quantity } },
            { new: true, runValidators: true }
        );
        if (!inventory) return res.status(400).json({ message: "Inventory không tồn tại hoặc không đủ stock để reserve" });
        res.status(200).json({ message: "Đã chuyển vào reserved", inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Sold: Giảm reserved, tăng soldCount
exports.sold = async (req, res) => {
    try {
        const { product, quantity } = req.body;
        if (!quantity || quantity <= 0) {
            return res.status(400).json({ message: "Quantity phải là một số dương." });
        }
        const inventory = await Inventory.findOneAndUpdate(
            { product: product, reserved: { $gte: quantity } },
            { $inc: { reserved: -quantity, soldCount: quantity } },
            { new: true, runValidators: true }
        );
        if (!inventory) return res.status(400).json({ message: "Inventory không tồn tại hoặc không đủ số lượng reserved" });
        res.status(200).json({ message: "Đã bán thành công", inventory });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};