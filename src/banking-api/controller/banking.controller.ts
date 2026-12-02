import express from 'express'
import { getAccountById } from '../services/operations.service.js';
import { save, resetData } from '../repository/store.repository.js';

export const router = express.Router();

router.post('/event', async (req: any, res: any) => {
    const { body } = req
    try{
        await save(body)
        res.status(201).end()
    } catch (error){
        return res.status(404).end()
    }
})
  
router.get('/balance', async (req: any, res: any) => {
    const { account_id } = req.query;
    const account = await getAccountById(account_id);
    
    if (!account) {
        return res.status(404).end();
    }

    res.status(200).end()
})

router.post('/reset', (req: any, res: any) => {
    resetData()
    return res.status(200).end()
})
