require('dotenv').config()

if (!process.env.SECRET || process.env.SECRET.length < 32) {
  console.error('FATAL: SECRET env variable is missing or too short (min 32 chars).')
  process.exit(1)
}