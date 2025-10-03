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

    const { originalname, filename, path, mimetype } = req.file;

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
        name: originalname,
        path: path,
        mediaType: mediaType,
      },
    };
    const newArtifact = new Artifact(payload);
    await newArtifact.save();

    return res.status(201).json(newArtifact);
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err });
  }
};

export const deleteArtifact = async (req, res) => {
  try {
    const artifact = await Artifact.findById(req.params.id);

    if (!artifact) {
      return res.status(404).json({ message: "Artifact not found" });
    }
    //check if user is the owner of artifact:
    if (req.user.userId != artifact.researcherId.toString()) {
      return res
        .status(403)
        .json({ message: "Can't delete another researcher's artifact" });
    }

    //delete it from db:
    await Artifact.findByIdAndDelete(req.params.id);

    return res.status(200).json({ message: "Artifact deleted" });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Server Error", error: err.message });
  }
};

//return a single artifact with Id:
export const getArtifact = async (req, res) => {
  try {
    const artifact = Artifact.findById(req.params.id);

    if (!artifact) {
      return res.status(404).json({ message: "Artifact not found" })
    }

    return res.status(200).json(artifact)
  } catch (err) {
    return res.status(500).json({ message: "Server Error", error: err.message });
  }
}

//find all artifacts with pagination and queries:
export const getAllArtifacts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 8;
    const mediaType = req.query.mediaType;

    const query = {};
    if (mediaType) {
      query["artifact.mediaType"] = mediaType;
    }
    //register.user.userID = UserActivation.find({userId : req.user-ID})
    const artifacts = await Artifact.find(query).skip((page - 1) * limit).limit(limit)

    const totalArtifacts = await Artifact.countDocuments(query);

    return res.status(200).json({
      artifacts,
      page,
      limit,
      totalPages: Math.ceil(totalArtifacts / limit),
      totalArtifacts
    });

  } catch (err) {
    return res.status(500).json({ message: "Server Error", error: err.message });
  }
}

export const getUserArtifacts = async (req, res) => {
  try{
    
    const artifacts = await Artifact.find({userId: req.user.userId });

    return res.status(200).json(artifacts)

    
  }catch(err){
    return res.status(500).json({ message: "Server error", error: err.message });
  }
}