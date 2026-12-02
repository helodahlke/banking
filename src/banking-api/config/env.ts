import path from 'node:path';

export const env = {
  port: Number(process.env.PORT ?? 3000),

  storePath: path.resolve(
    process.env.STORE_PATH ?? 'src/banking-api/data/store.json'
  ),
};