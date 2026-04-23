const router      = require('express').Router()
const path        = require('path')
const fs          = require('fs')
const auth        = require('../middleware/auth')
const internalKey = require('../middleware/internalKey')
const { uploadVideo, getFileUrl } = require('../utils/upload')
const { SiteSetting } = require('../database/models')

const videoDir = path.join(__dirname, '..', 'uploads', 'videos', 'section')
if (!fs.existsSync(videoDir)) fs.mkdirSync(videoDir, { recursive: true })

const upload = uploadVideo('section', 'file', 200)

router.use(internalKey)
router.use(auth)

// POST /api/admin/video-section/upload
router.post('/upload', upload, async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file provided' })
    const file_url = getFileUrl(req, '/uploads/videos/section')

    const [record] = await SiteSetting.findOrCreate({
      where:    { key: 'video_section_url' },
      defaults: { grp: 'video_section', value: file_url },
    })
    record.value = file_url
    record.grp   = 'video_section'
    await record.save()

    return res.json({ ok: true, url: file_url })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
})

module.exports = router
