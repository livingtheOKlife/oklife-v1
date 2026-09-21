const generateFileUrl = (filename) => {
  return process.env.SERVER_URL + `/storage/${filename}`
}

export default generateFileUrl
