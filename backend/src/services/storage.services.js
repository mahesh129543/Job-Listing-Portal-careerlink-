const cloudinary = require("./cloudinary");
console.log("🔥 STORAGE SERVICE LOADED");

const imageKitSendFiles = async (file, fileName) => {
  try {

    // convert buffer → base64
    const base64File =
      `data:application/octet-stream;base64,${file.toString("base64")}`;

    const res = await cloudinary.uploader.upload(base64File, {
      folder: "profile",
      resource_type: "auto", // supports image + pdf
      use_filename: true,
      unique_filename: true,
    });

    console.log("UPLOAD SUCCESS:", res.secure_url);

    return {
      url: res.secure_url,
    };

  } catch (error) {
    console.log("FULL ERROR:", error);
    throw error;
  }
};

module.exports = imageKitSendFiles;