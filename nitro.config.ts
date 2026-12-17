import process from 'node:process'
import { defineConfig } from 'nitro'

export default defineConfig({
  serverDir: './server',
  preset: process.env.VERCEL ? 'vercel' : 'node',
})
