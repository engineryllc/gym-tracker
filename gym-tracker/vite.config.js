import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import process from 'node:process'

let localRevision = 'local'
try {
  localRevision = execFileSync('git', ['rev-parse', '--short=7', 'HEAD'], { encoding: 'utf8' }).trim()
} catch {
  // Git metadata may not be available in packaged or exported source builds.
}

const revision = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7)
  || process.env.GITHUB_SHA?.slice(0, 7)
  || localRevision

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_APP_REVISION': JSON.stringify(revision),
  },
})
