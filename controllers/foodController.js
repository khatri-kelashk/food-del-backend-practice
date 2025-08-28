import foodModel from "../models/foodModel.js";
import fs from "fs";

const addFood = async (req, res) => {
    const image_filename = req.file ? req.file.filename : null;
    const { name, description, price, category } = req.body;

    if (!name || !description || !price || !category || !image_filename) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newFood = new foodModel({
      name,
      description,
      price,
      category,
      image: image_filename // Store only the first image
    });

  try {

    await newFood.save();
    res
      .status(201)
      .json({ success: true, message: "Food item added successfully", food: newFood });
  } catch (error) {
    console.error("Error adding food item:", error);
    res.status(500).json({ success: false, message: "Error while adding food item" });
  }
};

export { addFood };
