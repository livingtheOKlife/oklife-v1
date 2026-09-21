import multer from 'multer'
import path from 'path'
/**
 * Configures Multer's disk storage engine for uploaded files.
 *
 * Uploaded files are stored in the application's `server/storage/` directory.
 * Each file is given a generated filename consisting of its form field name,
 * the current timestamp, and the original file extension.
 *
 * @type {import('multer').StorageEngine}
 */
const storage = multer.diskStorage({
  /**
   * Determines the directory in which an uploaded file is stored.
   *
   * @param {import('express').Request} req - The incoming HTTP request.
   * @param {Express.Multer.File} file - Metadata for the uploaded file.
   * @param {import('multer').FileCallback} cb - Callback used to provide the
   *   destination directory or report an error.
   * @returns {void}
   */
  destination: function (req, file, cb) {
    cb(null, 'server/storage/')
  },
  /**
   * Generates a unique filename for an uploaded file.
   *
   * The generated filename uses the following format:
   *
   * `fieldName-timestamp.extension`
   *
   * The original filename is not preserved. Only its file extension is
   * extracted and retained.
   *
   * @param {import('express').Request} req - The incoming HTTP request.
   * @param {Express.Multer.File} file - Metadata for the uploaded file,
   *   including its original filename and form field name.
   * @param {import('multer').FileCallback} cb - Callback used to provide the
   *   generated filename or report an error.
   * @returns {void}
   */
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname)
    cb(null, `${file.fieldname}-${Date.now()}${ext}`)
  },
})
/**
 * Multer middleware configured to store uploaded files using the application's
 * disk storage configuration.
 *
 * This middleware can be applied to Express routes to process `multipart/form-data`
 * requests containing file uploads.
 *
 * @type {import('multer').Multer}
 */
const upload = multer({ storage: storage })

export default upload
