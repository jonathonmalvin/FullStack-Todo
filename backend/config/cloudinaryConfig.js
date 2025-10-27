const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: "dk9shzdcz",
    api_key: "734276776396792",
    api_secret: "W4Cqa6kspR3Pr1IZYHt1gwhnfnk"
});

module.exports = cloudinary;