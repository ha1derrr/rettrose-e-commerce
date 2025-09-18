import dbConnect from "@/lib/dbConnect";
import Product from "@/lib/models/Product";
import { ApiError } from "@/lib/ApiError";
import { NextResponse } from "next/server";
import { ApiResponse } from "@/lib/ApiResponse";

export async function GET(req, { params }) {
  try {
    await dbConnect();
    const { slug } = params;
    if (!slug) {
      throw new ApiError(404, "Slug is missing");
    }
    const product = await Product.findOne({ slug });
    if (!product) {
      return NextResponse.json(new ApiResponse(400, "Product not found"));
    }
    return NextResponse.json(
      new ApiResponse(200, product, "Product fetched successfully")
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      new ApiResponse(500, "An unexpected error occurred"),
      { status: 500 }
    );
  }
}
