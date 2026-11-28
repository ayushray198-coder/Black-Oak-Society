import Product from "../models/product.model.js";
import Brand from "../models/brand.model.js";
import Category from "../models/category.model.js";
import slugify from "slugify";
import mongoose from "mongoose";

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");



export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      brand,
      category,
      price,
      comparePrice,
      stock,
      sku,
      images,
      featured,
      isSignature,
      status,
    } = req.body;

    // Required Fields
    if (
      !name?.trim() ||
      !description?.trim() ||
      !brand ||
      !category ||
      !mongoose.Types.ObjectId.isValid(brand) ||
      !mongoose.Types.ObjectId.isValid(category) ||
      price === undefined ||
      stock === undefined ||
      !sku?.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0 ||
      !Array.isArray(images) ||
      images.length === 0 ||
      (Number(comparePrice) > 0 && Number(comparePrice) < Number(price))
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided.",
      });
    }

    // Check Brand
    const brandExists = await Brand.findById(brand);

    if (!brandExists) {
      return res.status(404).json({
        success: false,
        message: "Brand not found.",
      });
    }

    // Check Category
    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    // Duplicate SKU
    const skuExists = await Product.findOne({ sku });

    if (skuExists) {
      return res.status(400).json({
        success: false,
        message: "SKU already exists.",
      });
    }

    // Create Product
    const product = await Product.create({
      name,
      slug: slugify(name, { lower: true, strict: true }),
      description,
      brand,
      category,
      price,
      comparePrice,
      stock,
      sku,
      images,
      featured,
      isSignature: Boolean(isSignature),
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A product with this name or SKU already exists.",
      });
    }

    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



export const getAllProducts = async (req, res) => {
    try {
        const {
            search,
            brand,
            category,
            featured,
            signature,
            minPrice,
            maxPrice,
            page = 1,
            limit = 10,
            sort,
        } = req.query;

        const query = {
            status: "active",
        };

        // Search
        if (search?.trim()) {
            query.name = {
                $regex: escapeRegExp(search.trim()),
                $options: "i",
            };
        }

        // Brand Filter
        if (brand?.trim()) {
            query.brand = brand;
        }

        // Category Filter
        if (category?.trim()) {
            const categoryFilter = mongoose.Types.ObjectId.isValid(category)
                ? { _id: category }
                : { name: { $regex: `^${escapeRegExp(category.trim())}$`, $options: "i" } };
            const matchingCategory = await Category.findOne({
                ...categoryFilter,
                isActive: true,
            }).select("_id");

            if (!matchingCategory) {
                return res.status(200).json({
                    success: true,
                    message: "Products fetched successfully.",
                    pagination: { totalProducts: 0, currentPage: 1, totalPages: 0, perPage: 12 },
                    data: [],
                });
            }

            query.category = matchingCategory._id;
        }

        // Featured Filter
        if (featured === "true") {
            query.featured = true;
        } else if (featured === "false") {
            query.featured = false;
        }

        // Signature Filter
        if (signature === "true") {
            query.isSignature = true;
        } else if (signature === "false") {
            query.isSignature = false;
        }

        const requestedPage = Number(page);
        const requestedLimit = Number(limit);
        const currentPage = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
        const perPage = Number.isInteger(requestedLimit) && requestedLimit > 0
            ? Math.min(requestedLimit, 48)
            : 12;

        const min = Number(minPrice);
        const max = Number(maxPrice);
        if (minPrice !== undefined && Number.isFinite(min)) {
            query.price = { ...query.price, $gte: min };
        }
        if (maxPrice !== undefined && Number.isFinite(max)) {
            query.price = { ...query.price, $lte: max };
        }

        const sortOptions = {
            featured: { featured: -1, createdAt: -1 },
            "-createdAt": { createdAt: -1 },
            createdAt: { createdAt: 1 },
            price: { price: 1 },
            "-price": { price: -1 },
            name: { name: 1 },
        };
        const sortValue = sortOptions[sort] || sortOptions["-createdAt"];

        const totalProducts = await Product.countDocuments(query);

        const products = await Product.find(query)
            .populate("brand", "name")
            .populate("category", "name")
            .sort(sortValue)
            .skip((currentPage - 1) * perPage)
            .limit(perPage);

        return res.status(200).json({
            success: true,
            message: "Products fetched successfully.",
            pagination: {
                totalProducts,
                currentPage,
                totalPages: Math.ceil(totalProducts / perPage),
                perPage,
            },
            data: products,
        });
    } catch (error) {
        console.error("GET PRODUCTS ERROR:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error",
        });
    }
};




export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID.",
            });
        }

        const product = await Product.findOne({ _id: id, status: "active" })
            .populate("brand", "name")
            .populate("category", "name");

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product fetched successfully.",
            data: product,
        });
    } catch (error) {
        console.error("GET PRODUCT BY ID ERROR:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error",
        });
    }
};



export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      brand,
      category,
      price,
      comparePrice,
      stock,
      sku,
      images,
      featured,
      isSignature,
      status,
    } = req.body;

    if (
      !name?.trim() ||
      !description?.trim() ||
      !brand ||
      !category ||
      !mongoose.Types.ObjectId.isValid(brand) ||
      !mongoose.Types.ObjectId.isValid(category) ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0 ||
      !Number.isInteger(Number(stock)) ||
      Number(stock) < 0 ||
      !sku?.trim() ||
      !Array.isArray(images) ||
      images.length === 0 ||
      (Number(comparePrice) > 0 && Number(comparePrice) < Number(price))
    ) {
      return res.status(400).json({
        success: false,
        message: "Product details are invalid.",
      });
    }

    // Check Brand
    const brandExists = await Brand.findById(brand);

    if (!brandExists) {
      return res.status(404).json({
        success: false,
        message: "Brand not found.",
      });
    }

    // Check Category
    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        name,
        slug: slugify(name, { lower: true, strict: true }),
        description,
        brand,
        category,
        price,
        comparePrice,
        stock,
        sku,
        images,
        featured,
        isSignature,
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("brand", "name")
      .populate("category", "name");

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      data: updatedProduct,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A product with this name or SKU already exists.",
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
