import fs from "fs"
import crypto from "crypto"

export const generateHash = (filePath) => {
  const hash = crypto.createHash("sha256")
  const data = fs.readFileSync(filePath)
  hash.update(data)
  return hash.digest("hex")
}
