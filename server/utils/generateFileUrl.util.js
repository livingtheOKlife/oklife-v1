/**
 * Generates a publicly accessible URL for a stored file.
 *
 * The URL is constructed using the application's configured server URL and
 * the file's storage path. The resulting URL points to the `/storage/`
 * directory on the server.
 *
 * @param {string} filename - Name of the file for which to generate a URL.
 * @returns {string} Absolute URL pointing to the stored file.
 *
 * @example
 * const fileUrl = generateFileUrl('profile-picture.jpg')
 * // Returns: "https://example.com/storage/profile-picture.jpg"
 *
 * @throws {Error} May result in an invalid URL if `process.env.SERVER_URL`
 * is not configured.
 */
const generateFileUrl = (filename) => {
  return process.env.SERVER_URL + `/storage/${filename}`
}

export default generateFileUrl
