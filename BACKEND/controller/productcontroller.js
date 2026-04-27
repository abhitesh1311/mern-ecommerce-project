import Product from "../model/product.js";

// Add Product
export const addProduct = async (req, res) => {
  try {
    console.log("Body:", req.body);

    const { title, category, price, description, image, stock } = req.body;

    if (!title || !category || !price || !description || !image || !stock) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const product = await Product.create({
      title,
      category,
      price,
      description,
      image,
      stock,
    });

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.log("Add Product Error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Products + Search Product
export const getAllProducts = async (req, res) => {
  try {
    const search = req.query.search || "";

    let query = {};

    if (search) {
      query = {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ],
      };
    }

    const products = await Product.find(query);

    res.status(200).json(products);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Product
export const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Product
export const updateProduct = async (req, res) => {
  try {
    const { title, category, price, description, image, stock } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        title,
        category,
        price,
        description,
        image,
        stock,
      },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: error.message,
    });
  }
};