import express from 'express';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('../dist/iftikharyarkhan.com/browser/', import.meta.url));
const app = express();
app.use(express.static(directory));

const port = Number(process.env.PORT || 4173);
app.listen(port, '127.0.0.1', () => {
  console.log('Portfolio preview at http://127.0.0.1:' + port);
});
