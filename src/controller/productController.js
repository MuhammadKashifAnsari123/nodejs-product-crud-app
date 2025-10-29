import Product from "../models/Product.js";

// Create product
export const createProduct = async (req, res) => {
  const { title, description, price } = req.body;
  if (!title || !price)
    return res.status(400).json({ message: "Title and price are required" });

  const product = await Product.create({ title, description, price });
  res.status(201).json(product);
};

// Get all
export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.status(200).json(products);
};

// Get single
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.status(200).json(product);
};

// Update
export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!product) return res.status(404).json({ message: "Not found" });
  res.status(200).json(product);
};

// Delete
export const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.status(200).json({ message: "Product deleted" });
};
