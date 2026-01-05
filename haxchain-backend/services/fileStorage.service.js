import fs from "fs"
import path from "path"

export const storeFile = (file, case_id) => {
  const baseDir = path.join("storage", "evidence_files", case_id)

  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true })
  }

  const finalPath = path.join(baseDir, file.originalname)
  fs.renameSync(file.path, finalPath)

  return finalPath
}
