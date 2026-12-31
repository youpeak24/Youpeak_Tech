import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const API_ROUTES = ['chat', 'contact']

// Variables this config copied from .env into process.env. They are cleared before .env is read again,
// so edits take effect when Vite restarts (it otherwise keeps preferring the old process.env value).
const injected = (globalThis.__devEnvKeys ??= new Set())

/**
 * Serves the functions in api/ during `npm run dev`, so the chat and contact form work locally
 * without `vercel dev`. In production Vercel runs the same files as serverless functions.
 */
function devApi(env) {
  return {
    name: 'youpeak-dev-api',
    apply: 'serve',
    configureServer(server) {
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] !== undefined) continue
        process.env[key] = value
        injected.add(key)
      }

      for (const name of API_ROUTES) {
        server.middlewares.use(`/api/${name}`, async (req, res) => {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          try {
            req.body = JSON.parse(Buffer.concat(chunks).toString() || 'null')
          } catch {
            req.body = null
          }
          res.status = (code) => {
            res.statusCode = code
            return res
          }
          res.json = (payload) => {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(payload))
          }
          try {
            const { default: handler } = await server.ssrLoadModule(`/api/${name}.js`)
            await handler(req, res)
          } catch (err) {
            server.config.logger.error(String(err?.stack ?? err))
            if (!res.writableEnded) res.status(500).json({ error: 'Server error.' })
          }
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  for (const key of injected) delete process.env[key]
  injected.clear()
<<<<<<< HEAD
  return {
    plugins: [react(), devApi(loadEnv(mode, process.cwd(), ''))],
    // The prerender step reads the manifest to preload each page's own files, then deletes it.
    build: { manifest: true, chunkSizeWarningLimit: 900 },
  }
=======
  return { plugins: [react(), devApi(loadEnv(mode, process.cwd(), ''))] }
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
})
