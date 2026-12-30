import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { rateLimit } from 'express-rate-limit'
import { sendInquiryEmail } from './mailer.js'
import { validateInquiry } from './validate.js'

const app  = express()
const PORT = process.env.PORT || 5000

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '20kb' }))
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  methods: ['POST'],
}))

// Rate-limit inquiry endpoint: max 10 requests per 15 min per IP
const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

// ── Routes ──────────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'PK Nexus Inquiry Server' }))

app.post('/api/inquiry', inquiryLimiter, async (req, res) => {
  try {
    const body = req.body

    // Honeypot check – bots fill the hidden website_url field
    if (body.website_url && body.website_url.trim() !== '') {
      // Silently accept but don't send email
      return res.json({ success: true, message: 'Inquiry received.' })
    }

    // Validate fields
    const errors = validateInquiry(body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors[0] })
    }

    await sendInquiryEmail(body)

    return res.json({
      success: true,
      message: 'Your inquiry has been received. We will contact you shortly.',
    })

  } catch (err) {
    console.error('Inquiry error:', err.message)
    return res.status(500).json({
      success: false,
      message: 'Failed to send inquiry. Please contact us directly at Pknexusgroup@gmail.com or call 8340133207.',
    })
  }
})

// ── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ PK Nexus inquiry server running on http://localhost:${PORT}`)
})
