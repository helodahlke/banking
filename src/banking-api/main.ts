import { app } from './app.js';

const port = 3000;

app.listen(port, () => {
  console.log(`Banking API listening on port ${port}`);
});