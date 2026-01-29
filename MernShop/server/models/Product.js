import mongoose from 'mongoose';


const productSchema = new mongoose.Schema({
title: { type: String, required: true },
description: { type: String, default: '' },
price: { type: Number, required: true, min: 0 },
images: { type: [String], default: '' },
stock: { type: Number, default: 0 },
category: { type: String}, 
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });


export default mongoose.model('Product', productSchema);