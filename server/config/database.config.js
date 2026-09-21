import mongoose, { mongo } from 'mongoose'
/**
 * Establishes a connection to the MongoDB database.
 *
 * The MongoDB connection URI is read from the `MONGO_URI` environment
 * variable. If the connection succeeds, the database host is logged.
 *
 * If the connection fails, the error is logged and the Node.js process
 * terminates with a failure exit code.
 *
 * @async
 * @returns {Promise<void>} Resolves when the MongoDB connection has been
 *   successfully established. The process exits if the connection fails.
 * @throws {never} Connection errors are caught internally and cause the
 *   process to exit with status code `1`.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    console.log(`MongoDB Connected: ${conn.connection.host}`)
  } catch (error) {
    console.log(`Error: ${error.message}`)
    process.exit(1)
  }
}

export default connectDB
