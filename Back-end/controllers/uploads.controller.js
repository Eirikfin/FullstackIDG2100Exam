import fs from 'fs';
import path from 'path';

export async function serveUpload(req, res) {
  const { filename } = req.params;
  const uploadsDir = path.join(process.cwd(), 'uploads');
  const filePath   = path.join(uploadsDir, filename);

  console.log('[serveUpload] requested filename:', filename);
  console.log('[serveUpload] resolving to path:', filePath);

  fs.stat(filePath, (err, stats) => {
    if (err) {
      console.error('[serveUpload] fs.stat error:', err.message);
      return res.status(404).json({ message: 'File not found' });
    }
    if (!stats.isFile()) {
      console.error('[serveUpload] not a file:', filePath);
      return res.status(404).json({ message: 'Not a file' });
    }

    res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
    fs.createReadStream(filePath).pipe(res);
  });
}
