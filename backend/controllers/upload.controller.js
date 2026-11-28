import uploadImage from "../utils/uploadImage.js";

const hasValidImageSignature = (buffer) => {
    const isPng = buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    const isWebp = buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
    const isGif = buffer.toString("ascii", 0, 3) === "GIF";
    return isPng || isJpeg || isWebp || isGif;
};

export const uploadSingleImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image.",
            });
        }

        if (!hasValidImageSignature(req.file.buffer)) {
            return res.status(400).json({
                success: false,
                message: "The uploaded file is not a supported image.",
            });
        }

        const folder = req.body.folder || "Black-Oak-Society";
        if (typeof folder !== "string" || !/^[a-zA-Z0-9/_-]{1,100}$/.test(folder)) {
            return res.status(400).json({
                success: false,
                message: "Invalid upload folder.",
            });
        }

        const result = await uploadImage(req.file.buffer, folder);

        return res.status(200).json({
            success: true,
            message: "Image uploaded successfully.",
            data: result,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Image upload failed.",
        });
    }
};
