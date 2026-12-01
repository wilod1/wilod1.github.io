// GitHub Pages serves 404.html for any path that has no real file.
// Copying index.html to 404.html lets React Router handle those paths
// (direct visits and refreshes on /projects, /blog, etc.).
import { copyFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
console.log('Copied dist/index.html -> dist/404.html')
