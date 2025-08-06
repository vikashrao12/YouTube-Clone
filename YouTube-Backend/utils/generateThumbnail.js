const ffmpeg = require("fluent-ffmpeg");
const path = require("path");

const generateThumbnail = (videoPath, thumbnailPath, time = "5") => {
  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .on("end", () => resolve(thumbnailPath))
      .on("error", (err) => reject(err))
      .screenshots({
        count: 1,
        folder: path.dirname(thumbnailPath),
        filename: path.basename(thumbnailPath),
        size: "320x240",
        timemarks: [time],
      });
  });
};

module.exports = generateThumbnail;
