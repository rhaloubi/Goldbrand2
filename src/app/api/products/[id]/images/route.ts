import { type NextRequest } from "next/server";
import { addImages } from "../../../../../server/controllers/productController";
import multer from "multer";

// Configure multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Use multer to parse the form data
    const formData = await request.formData();
    const files = formData.getAll('images') as File[];

    if (!files || files.length === 0) {
      return Response.json({ success: false, message: "No images provided" }, { status: 400 });
    }

    // Convert File to Express.Multer.File format (simplified)
    const multerFiles = await Promise.all(
      files.map(async (file) => ({
        buffer: Buffer.from(await file.arrayBuffer()),
        originalname: file.name,
        mimetype: file.type,
        size: file.size,
      }))
    );

    return addImages(params.id, multerFiles);
  } catch (error) {
    console.error("Add images error:", error);
    return Response.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}