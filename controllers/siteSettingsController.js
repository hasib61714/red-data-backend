const { SiteSetting } = require('../database/models')

// GET /api/admin/site-settings?group=xxx  OR all
async function getAll(req, res) {
  try {
    const where = {}
    if (req.query.group) where.grp = req.query.group
    const settings = await SiteSetting.findAll({ where, order: [['id', 'ASC']] })
    return res.json({ settings })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// GET /api/site-settings  (public — all non-sensitive)
async function getPublic(_req, res) {
  try {
    const settings = await SiteSetting.findAll({ order: [['id', 'ASC']] })
    return res.json({ settings })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// POST /api/admin/site-settings  (create single)
async function create(req, res) {
  try {
    const { grp, key, value } = req.body
    if (!key) return res.status(400).json({ error: 'key is required' })

    const [setting, created] = await SiteSetting.findOrCreate({
      where:    { key },
      defaults: { grp: grp || 'general', value: value || '' },
    })
    if (!created) {
      setting.value = value || ''
      if (grp) setting.grp = grp
      await setting.save()
    }
    return res.status(created ? 201 : 200).json({ setting })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// PUT /api/admin/site-settings  (bulk upsert: body = { settings: [{key, value, grp}] })
async function upsert(req, res) {
  try {
    const { settings } = req.body
    if (!Array.isArray(settings)) {
      return res.status(400).json({ error: 'settings array is required' })
    }

    const results = []
    for (const item of settings) {
      if (!item.key) continue
      const [record] = await SiteSetting.findOrCreate({
        where:    { key: item.key },
        defaults: { grp: item.grp || 'general', value: item.value || '' },
      })
      record.value = item.value !== undefined ? item.value : record.value
      if (item.grp) record.grp = item.grp
      await record.save()
      results.push(record)
    }
    return res.json({ settings: results })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

// DELETE /api/admin/site-settings/:key
async function remove(req, res) {
  try {
    const setting = await SiteSetting.findOne({ where: { key: req.params.key } })
    if (!setting) return res.status(404).json({ error: 'Setting not found' })
    await setting.destroy()
    return res.json({ message: 'Setting deleted' })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
}

module.exports = { getAll, getPublic, create, upsert, remove }
