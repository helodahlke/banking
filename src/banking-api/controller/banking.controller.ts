import express from 'express'
import { getAccountById } from '../services/operations.service.js';
import { save, resetData } from '../repository/store.repository.js';

export const router = express.Router();

router.post('/event', async (req: any, res: any) => {
    const { body } = req
    
    try{
        const formatReturn = await save(body)
        res.status(201).send(formatReturn).end() 
    } catch (error){
        return res.status(404).send('0').end()
    }
})
  
router.get('/balance', async (req: any, res: any) => {
    const { account_id } = req.query;

    try {
        const account = await getAccountById(account_id)
        res.status(200).send(account.balance.toString()).end()
    } catch (error){
        return res.status(404).send('0').end();
    }

})

router.post('/reset', (req: any, res: any) => {
    resetData()
    return res.status(200).send('OK').end()
})
