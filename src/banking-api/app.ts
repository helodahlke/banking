import express from 'express';
import bodyParser from 'body-parser';
import { router } from './controller/banking.controller.js';

export const app = express();

app.use(bodyParser.json({ limit: '5mb' }));
app.use('/', router);