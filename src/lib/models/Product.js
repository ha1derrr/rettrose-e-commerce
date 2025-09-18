import mongoose, { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a product name"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: [true, "Please provide a product description."],
    },
    price: {
      type: Number,
      required: [true, "Please provide a product price."],
      min: [0, "Price cannot be negative."],
    },
    images: {
      type: [String],
      required: [true, "Please provide atleast one product image"],
    },
    category: {
      type: String,
      required: [true, "Please provide a product category."],
      enum: ["flats", "slippers", "wedges", "sliders", "shoes"],
    },
    variants: [
      {
        size: {
          type: String,
          required: true,
        },
        color: {
          type: String,
          required: true,
        },
        sku: {
          type: String,
          required: true,
          unique: true,
        },
        stock: {
          type: Number,
          required: true,
          min: 0,
          default: 0,
        },
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Product = mongoose.models.Product || model("Product", productSchema);
export default Product;
