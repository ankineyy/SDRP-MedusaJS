import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import multer from "multer";
import { AwsS3Service } from "src/modules/AwsS3/service";

const awsS3Service = new AwsS3Service();

const upload = multer({ storage: multer.memoryStorage() });

export async function POST(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  upload.single("image")(req, res, async (err) => {
    if (err) {
      return res
        .status(500)
        .json({ message: "File upload failed", error: err.message });
    }

    const { file } = req;


    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    try {
      const filename = `${Date.now()}-${file.originalname}`;

      const result = await awsS3Service.uploadFile(file.buffer, filename);

      res.status(200).json({
        message: "File uploaded successfully",
        fileUrl: result.url,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "File upload failed", error: error.message });
    }
  });
}
