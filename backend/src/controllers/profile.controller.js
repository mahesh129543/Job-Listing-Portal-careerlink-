const profileModel = require("../models/profile.Model");
const imageKitSendFiles = require("../services/storage.services.js");

// ------------------------------
// create profile controller
// ------------------------------
const createProfileController = async (req, res) => {
  try {
    const userID = req.user._id;

    const {
      firstName,
      lastName,
      email,
      number,
      description,
      dob,
      age,
      gender,
      languages,
      qualification,
      experience,
    } = req.body;

    let photoUrl = "";
    let coverImageUrl = "";
    let resumeUrl = "";

    // ---------- upload photo ----------
    if (req.files?.photo) {
      const photo = req.files.photo[0].buffer;
      const fileName = req.files.photo[0].originalname;

      const uploadPhoto = await imageKitSendFiles(photo, fileName);

      if (!uploadPhoto?.url) {
        return res.status(500).json({
          success: false,
          message: "Photo upload failed",
        });
      }

      photoUrl = uploadPhoto.url;
    }

    // ---------- upload cover image ----------
    if (req.files?.coverImage) {
      const coverImage = req.files.coverImage[0].buffer;
      const fileName = req.files.coverImage[0].originalname;

      const uploadCoverImage = await imageKitSendFiles(
        coverImage,
        fileName
      );

      if (!uploadCoverImage?.url) {
        return res.status(500).json({
          success: false,
          message: "Cover image upload failed",
        });
      }

      coverImageUrl = uploadCoverImage.url;
    }

    // ---------- upload resume ----------
    if (req.files?.resume) {
      const resume = req.files.resume[0].buffer;
     const fileName = req.files.resume[0].originalname || "resume.pdf";

      const uploadResume = await imageKitSendFiles(resume, fileName);

      if (!uploadResume?.url) {
        return res.status(500).json({
          success: false,
          message: "Resume upload failed",
        });
      }

      resumeUrl = uploadResume.url;
    }

    // ---------- create profile ----------
    const profile = await profileModel.create({
      user: userID,
      photoUrl,
      coverImageUrl,
      firstName,
      lastName,
      email,
      number,
      description,
      dob,
      age,
      gender,
      languages,
      qualification,
      experience,
      resumeUrl,
    });

    return res.status(201).json({
      success: true,
      message: "Profile details saved successfully",
      profile,
    });
  } catch (error) {
    console.log("error in profile controller", error);

    return res.status(500).json({
      success: false,
      message: "Error creating profile",
    });
  }
};

// ------------------------------
// update profile controller
// ------------------------------
const updateProfileController = async (req, res) => {
  try {
    const userId = req.user._id;

    const profile = await profileModel.findOne({ user: userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    const updateData = { ...req.body };

    // ---------- update photo ----------
    if (req.files?.photo) {
      const photo = req.files.photo[0].buffer;
      const fileName = req.files.photo[0].originalname;

      const uploadedPhoto = await imageKitSendFiles(photo, fileName);

      if (uploadedPhoto?.url) {
        updateData.photoUrl = uploadedPhoto.url;
      }
    }

    // ---------- update cover image ----------
    if (req.files?.coverImage) {
      const coverImage = req.files.coverImage[0].buffer;
      const fileName = req.files.coverImage[0].originalname;

      const uploadCoverImage = await imageKitSendFiles(
        coverImage,
        fileName
      );

      if (uploadCoverImage?.url) {
        updateData.coverImageUrl = uploadCoverImage.url;
      }
    }

    // ---------- update resume ----------
    if (req.files?.resume) {
      const resume = req.files.resume[0].buffer;
      const fileName = req.files.resume[0].originalname;

      const uploadResume = await imageKitSendFiles(resume, fileName);

      if (uploadResume?.url) {
        updateData.resumeUrl = uploadResume.url;
      }
    }

    const updatedProfile = await profileModel.findOneAndUpdate(
      { user: userId },
      { $set: updateData },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: updatedProfile,
    });
  } catch (error) {
    console.log("error in update profile", error);

    return res.status(500).json({
      success: false,
      message: "Error updating profile",
    });
  }
};

// ------------------------------
// get profile controller
// ------------------------------
const getProfileController = async (req, res) => {
  try {
    const userId = req.user._id;

    const profile = await profileModel.findOne({ user: userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      profile,
    });
  } catch (error) {
    console.log("error in get profile", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ------------------------------
// profile progress controller
// ------------------------------
const getPorfileProgressController = async (req, res) => {
  try {
    const userId = req.user._id;

    const profile = await profileModel.findOne({ user: userId });

    if (!profile) {
      return res.status(200).json({
        success: true,
        percent: 0,
        message: "Profile not found",
      });
    }

    const fieldsToCheck = [
      "photoUrl",
      "coverImageUrl",
      "firstName",
      "lastName",
      "email",
      "number",
      "description",
      "dob",
      "age",
      "gender",
      "languages",
      "qualification",
      "experience",
      "resumeUrl",
    ];

    let filledCount = 0;

    fieldsToCheck.forEach((field) => {
      if (profile[field] && profile[field] !== "") {
        filledCount++;
      }
    });

    const percent = Math.round(
      (filledCount / fieldsToCheck.length) * 100
    );

    return res.status(200).json({
      success: true,
      message: "Profile progress fetched successfully",
      percent,
    });
  } catch (error) {
    console.log("Error fetching profile progress:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while calculating profile progress",
    });
  }
};

module.exports = {
  createProfileController,
  updateProfileController,
  getProfileController,
  getPorfileProgressController,
};