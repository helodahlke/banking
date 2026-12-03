
import { Deposit, Transfer, Register, Event, Withdraw } from './../interface/event.interface.js'
import { getAllRegisters } from '../repository/store.repository.js';
import { Account } from '../interface/account.interface.js';

async function getAccountById(id: string) {
  let account; 
  const allRegisters = await getAllRegisters();
 
  if(Object.keys(allRegisters).length > 0){

    account = allRegisters.accounts.find(
      account => account.id === id
    );

  }
  if(!account){
    throw new Error("No account")
  }

  return account;

}

function adjustBalanceAfterDeposit(allRegisters: Register, payload: Deposit) {
  
  const account = allRegisters.accounts.find(
    account => account.id === payload.destination
  );

  if (!account) {
    throw new Error('Account not found');
  }

  account.balance += payload.amount;
  return account
}

function adjustBalanceAfterWithdraw(allRegisters: Register, payload: Withdraw) {
  const account = allRegisters.accounts.find(
    account => account.id === payload.origin
  );

  if (account) {
    account.balance -= payload.amount;
    return account
  }  

  if (!account) {
    throw new Error("Non existing account");
  }

}


function adjustBalanceAfterTransfer(
  allRegisters: Register,
  payload: Transfer
) {

  const originAccount = allRegisters.accounts.find(
    account => account.id === payload.origin
  );

  let destinationAccount = allRegisters.accounts.find(
    account => account.id === payload.destination
  );

  if (!originAccount) {
    throw new Error("Non existing account");
  }

  if (!destinationAccount) {
    destinationAccount = createAccount(allRegisters,  {
        "type": "deposit",
        "destination": payload.destination,
        "amount": 0  
    });

    
  }
  if (originAccount.balance < payload.amount) {
    throw new Error("No balance");
  }

  originAccount.balance -= payload.amount;
  
  destinationAccount.balance += payload.amount;
 
  return { originAccount, destinationAccount }
}

function createAccount(allRegisters: Register, event: Deposit): Account {
   const newAccount: Account = {
    "amount": event.amount,
    "id": event.destination,
    "balance": event.amount
  };

  allRegisters.accounts.push(newAccount);

  return newAccount;
  
}

export {
  createAccount,
  getAccountById,
  adjustBalanceAfterDeposit,
  adjustBalanceAfterTransfer,
  adjustBalanceAfterWithdraw,
};
