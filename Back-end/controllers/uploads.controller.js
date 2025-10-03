import fs from 'fs';
import path from 'path';

export async function serveUpload(req, res) {
  const { filename } = req.params;
  const uploadsDir = path.join(process.cwd(), 'uploads');
  const filePath   = path.join(uploadsDir, filename);
  
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      return res.status(404).json({ message: "File not found" });
    }
    res.sendFile(filePath);
  });
}