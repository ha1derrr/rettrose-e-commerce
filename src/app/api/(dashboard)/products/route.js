import dbConnect from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import { ApiError } from "@/lib/ApiError";
import { ApiResponse } from "@/lib/ApiResponse";
import Product from "@/lib/models/Product";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    if (!body) {
      throw new ApiError(400, "Request body is missing.");
    }

    const { name, slug, description, images, category, variants } = body;
    if (!name || !slug || !description || !images || !category || !variants) {
      throw new ApiError(400, "Please provide all required fields.");
    }

    if (variants.length === 0) {
      throw new ApiError(400, "A product must have at least one variant.");
    }

    const product = await Product.create(body);

    if (!product) {
      throw new ApiError(500, "Failed to create the product.");
    }

    return NextResponse.json(
      new ApiResponse(201, product, "Product created successfully"),
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    if (error.name === "ValidationError") {
      return NextResponse.json(new ApiError(400, "Validation Error"), {
        status: 400,
      });
    }

    return NextResponse.json(
      new ApiError(500, "An unexpected error occurred"),
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {
    await dbConnect();
    const products = await Product.find({});
    if (!products || products.length === 0) {
      return NextResponse.json(new ApiResponse(200, [], "No products found"), {
        status: 200,
      });
    }
    return NextResponse.json(
      new ApiResponse(200, products, "Products fetched successfully"),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      new ApiError(500, "An unexpected error occurred"),
      {
        status: 500,
      }
    );
  }
}
