const ImageKit = require('imagekit');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT 
});

/**
 * Upload a file to ImageKit
 * @param {Buffer|string} file - file buffer (from multer) or base64 string
 * @param {string} fileName - name of the file
 * @param {string} folder - optional folder path in ImageKit
 * @returns {Promise<Object>} - uploaded file metadata
 */
async function uploadFile(file, fileName, folder = "/food-videos") {
    try {
        const result = await imagekit.upload({
            file,       // required
            fileName,   // required
            folder      // optional folder to store in
        });
        return result; // contains URL, fileId, etc.
    } catch (error) {
        console.error("Error uploading file to ImageKit:", error);
        throw error;
    }
}

module.exports = { uploadFile };
