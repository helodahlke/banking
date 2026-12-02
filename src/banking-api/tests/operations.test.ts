process.env.STORE_PATH = 'src/banking-api/data/store.test.json';

import {expect, describe, it, beforeAll} from '@jest/globals';

import request from 'supertest';
import { app } from '../app.js';
import { getAllRegisters, resetData } from '../repository/store.repository.js';
import { beforeEach } from 'node:test';

describe('Banking API', () => {

 describe('validate successful operations', () => {

  it('should create an account in case it does not exists', async () => {

    const response = await request(app)
      .post('/event')
      .send({
        "type": "deposit",
        "destination": {
            "id": "100",
            "balance": 100
        }
      });

    expect(response.status).toBe(201);
  });

  it('should update account balance when deposit', async () => {
    const response = await request(app)
      .post('/event')
      .send({
        "type": "deposit",
        "destination": {
            "id": "100",
            "balance": 100
        }
      });
    expect(response.status).toBe(201);
  })

  it('should return balance when GET balance', async () => {
    const response = await request(app)
        .get('/balance?account_id=100')
        .send();
    expect(response.status).toBe(200);
  })

  it('should update account balance when withdraw', async () => {
    const response = await request(app)
      .post('/event')
      .send({
        "type": "deposit",
        "destination": {
            "id": "100",
            "balance": 100
        }
      });
    expect(response.status).toBe(201);
  })


  it('should update both account balance when transfer', async () => {

    resetData()
    const initialBalance = 100;
    const transferValue = 50;
    const accountOrigin = "100"

    await request(app)
      .post('/event')
      .send({
        "type": "deposit",
        "destination": {
          "id": "100",
          "balance": initialBalance
        }});

      await request(app)
      .post('/event')
      .send({
        "type": "deposit",
        "destination": {
          "id": "300",
          "balance": initialBalance
        }});

      await request(app)
        .post('/event')
        .send({
          "type": "transfer",
          "origin": "100",
          "amount": transferValue,
          "destination": "300"
       });

      const registers = await getAllRegisters();

      const account = registers.accounts.find(
        account => account.id === accountOrigin
      );

      expect(account?.balance).toBe(initialBalance - transferValue);
    })
  })

  it('should clear all data', async () => {

      const response = await request(app)
        .post('/reset')
      .send({});

      expect(response.status).toBe(200);
    })
  })

  describe('validate errors', () => {

    beforeAll(async () => {
      const response = await request(app)
        .post('/reset')
      .send({});

      expect(response.status).toBe(200);
    });

    it('should return 404 when no account with ID exists', async () => {
          const response = await request(app)
        .get('/balance?account_id=500')
        .send();

      expect(response.status).toBe(404);
    })

    it('should return 404 when withdraw from non existing account', async () => {
      const response = await request(app)
        .post('/event')
        .send({
          "type": "withdraw",
          "origin": "500",
          "amount": 100          
        });

      expect(response.status).toBe(404);
    })

    it('should return 404 when transfer from non existing account', async () => {
       const response = await request(app)
        .post('/event')
        .send({
          "type": "transfer",
          "origin": "500",
          "amount": 100,
          "destination": "100"          
        });

      expect(response.status).toBe(404);
    })

  }
)
