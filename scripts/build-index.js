// Collects content/settings.json and every content/projects/*.json into content/index.json,
// which the site loads. Netlify runs this on every deploy (see netlify.toml).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'content', 'projects');
const settings = JSON.parse(fs.readFileSync(path.join(root, 'content', 'settings.json'), 'utf8'));
const projects = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => {
  const p = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  p.id = f.replace(/\.json$/, '');
  p.images = (p.images || []).map(i => (typeof i === 'object' && i ? i.image : i)).filter(Boolean);
  return p;
}).sort((a, b) => (a.order ?? 1e9) - (b.order ?? 1e9) || String(a.title).localeCompare(String(b.title)));
fs.writeFileSync(path.join(root, 'content', 'index.json'), JSON.stringify({ settings, projects }));
console.log(`index.json: ${projects.length} projects`);
