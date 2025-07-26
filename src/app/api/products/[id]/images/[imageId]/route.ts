import { type NextRequest } from "next/server";
import { deleteImage } from "../../../../../../server/controllers/productController";

export async function DELETE(request: NextRequest, { params }: { params: { id: string; imageId: string } }) {
  return deleteImage(params.id, params.imageId);
}