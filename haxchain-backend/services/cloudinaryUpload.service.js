import cloudinary from "../config/cloudinary.js"

export const uploadToCloudinary = async (file, case_id) => {
  const result = await cloudinary.uploader.upload(file.path, {
    folder: `haxchain/cases/${case_id}`,
    resource_type: "raw"
  })

  return {
    url: result.secure_url,
    public_id: result.public_id,
    file_type: file.mimetype
  }
}
