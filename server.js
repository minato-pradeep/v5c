import express from 'express';
import { program } from 'commander';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';

// To support __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

// Middleware
app.use(cors());
// Serve static files from a 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Define a route that uses the split.js logic
app.get('/split', (req, res) => {
  try {
    const inputString = req.query.text || '';
    const separator = req.query.separator || '/';
    const first = req.query.first === 'true';

    if (!inputString) {
      return res.status(400).send('<h1>Error</h1><p>Please provide a "text" query parameter.</p><a href="/">Go back</a>');
    }

    const limit = first ? 1 : undefined;
    const result = inputString.split(separator, limit);

    res.send(`
    <h1>Split Result</h1>
    <p>Input: "${inputString}"</p>
    <p>Separator: "${separator}"</p>
    <p>First only: ${first}</p>
    <p>Result: <code>${JSON.stringify(result)}</code></p>
    <a href="/">Go back</a>
  `);
  } catch (error) {
    console.error(error);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(port, () => {
  console.log(`Web server running at http://localhost:${port}`);
  console.log(`Try splitting: http://localhost:${port}/split?text=hello/world/from/browser&separator=/`);
  console.log(`Or with first only: http://localhost:${port}/split?text=hello/world/from/browser&separator=/&first=true`);
});