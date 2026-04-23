const multer     = require('multer')
const path       = require('path')
const { v4: uuidv4 } = require('uuid')
const cloudinary = require('cloudinary').v2
const { CloudinaryStorage } = require('multer-storage-cloudinary')

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-msvideo']
const ALLOWED_FILE_TYPES  = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]

// ── Detect environment ────────────────────────────────────────────────────────
const USE_CLOUDINARY = !!(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
)

if (USE_CLOUDINARY) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key:    process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  })
}

// ── Local disk storage (development) ─────────────────────────────────────────
function imageStorage(subfolder) {
  return multer.diskStorage({
    destination(_req, _file, cb) {
      cb(null, path.join(__dirname, '..', 'uploads', 'images', subfolder))
    },
    filename(_req, file, cb) {
      const ext = path.extname(file.originalname).toLowerCase()
      cb(null, `${uuidv4()}${ext}`)
    },
  })
}

function fileStorage(subfolder) {
  return multer.diskStorage({
    destination(_req, _file, cb) {
      cb(null, path.join(__dirname, '..', 'uploads', 'files', subfolder))
    },
    filename(_req, file, cb) {
      const ext = path.extname(file.originalname).toLowerCase()
      cb(null, `${uuidv4()}${ext}`)
    },
  })
}

function videoStorage(subfolder) {
  return multer.diskStorage({
    destination(_req, _file, cb) {
      cb(null, path.join(__dirname, '..', 'uploads', 'videos', subfolder))
    },
    filename(_req, file, cb) {
      const ext = path.extname(file.originalname).toLowerCase()
      cb(null, `${uuidv4()}${ext}`)
    },
  })
}

// ── Cloudinary storage (production) ──────────────────────────────────────────
function cloudinaryImageStorage(folder) {
  return new CloudinaryStorage({
    cloudinary,
    params: { folder: `red-data/${folder}`, allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg'] },
  })
}

function cloudinaryFileStorage(folder) {
  return new CloudinaryStorage({
    cloudinary,
    params: {
      folder:           `red-data/${folder}`,
      resource_type:    'raw',
      allowed_formats:  ['pdf', 'doc', 'docx', 'xls', 'xlsx'],
    },
  })
}

function cloudinaryVideoStorage(folder) {
  return new CloudinaryStorage({
    cloudinary,
    params: {
      folder:          `red-data/${folder}`,
      resource_type:   'video',
      allowed_formats: ['mp4', 'webm', 'ogg', 'mov', 'avi'],
    },
  })
}

// ── Filters ───────────────────────────────────────────────────────────────────
function imageFilter(_req, file, cb) {
  if (ALLOWED_IMAGE_TYPES.includes(file.mimetype)) cb(null, true)
  else cb(new Error('Only image files are allowed (JPEG, PNG, WebP, GIF, SVG)'))
}

function documentFilter(_req, file, cb) {
  if (ALLOWED_FILE_TYPES.includes(file.mimetype)) cb(null, true)
  else cb(new Error('Only PDF, Word, and Excel files are allowed'))
}

function videoFilter(_req, file, cb) {
  if (ALLOWED_VIDEO_TYPES.includes(file.mimetype)) cb(null, true)
  else cb(new Error('Only MP4, WebM, OGG, MOV, AVI files are allowed'))
}

// ── Exported helpers ──────────────────────────────────────────────────────────
const uploadImage = (subfolder = 'misc', fieldName = 'image', maxSizeMB = 5) =>
  multer({
    storage:    USE_CLOUDINARY ? cloudinaryImageStorage(subfolder) : imageStorage(subfolder),
    fileFilter: imageFilter,
    limits:     { fileSize: maxSizeMB * 1024 * 1024 },
  }).single(fieldName)

const uploadFile = (subfolder = 'misc', fieldName = 'file', maxSizeMB = 20) =>
  multer({
    storage:    USE_CLOUDINARY ? cloudinaryFileStorage(subfolder) : fileStorage(subfolder),
    fileFilter: documentFilter,
    limits:     { fileSize: maxSizeMB * 1024 * 1024 },
  }).single(fieldName)

const uploadVideo = (subfolder = 'misc', fieldName = 'file', maxSizeMB = 200) =>
  multer({
    storage:    USE_CLOUDINARY ? cloudinaryVideoStorage(subfolder) : videoStorage(subfolder),
    fileFilter: videoFilter,
    limits:     { fileSize: maxSizeMB * 1024 * 1024 },
  }).single(fieldName)

// When Cloudinary is used, req.file.path holds the URL
function getFileUrl(req, localPrefix) {
  if (!req.file) return null
  if (USE_CLOUDINARY) return req.file.path   // Cloudinary URL
  return `${localPrefix}/${req.file.filename}` // local URL
}

module.exports = { uploadImage, uploadFile, uploadVideo, getFileUrl, USE_CLOUDINARY }
