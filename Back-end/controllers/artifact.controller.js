import Artifact from "../models/artifacts.model.js";

export const addArtifact = async (req, res) => {
  try {
    if (!(req.user.role === "researcher" || req.user.role === "admin")) {
      return res
        .status(403)
        .json({ message: "Must be researcher or admin to upload artifacts." });
    }
    if (!req.file) {
      return res.status(400).json({ message: "No file was uploaded" });
    }

    const { filename, path, mimetype } = req.file;

    // Determine media type gotten from Webproject: Eirik
    let mediaType;
    if (mimetype.startsWith("image")) {
      mediaType = "image";
    } else if (mimetype.startsWith("video")) {
      mediaType = "video";
    } else if (mimetype.startsWith("audio")) {
      mediaType = "audio";
    } else {
      mediaType = "text"; //other types are considered text
    }

    const payload = {
      userId: req.user.userId,
      artifact: {
        name: filename,
        path: path,
        mediaType: mediaType,
      },
    };
    const newArtifact = new Artifact(payload);
    await newArtifact.save();

    return res.status(201).json(newArtifact);
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err});
  }
};
