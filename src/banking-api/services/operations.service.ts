
import { Deposit, Transfer, Register, Event, Withdraw } from './../interface/event.interface.js'
import { getAllRegisters } from '../repository/store.repository.js';

async function getAccountById(id: string) {

  const allRegisters = await getAllRegisters();
 
  if(Object.keys(allRegisters).length === 0){
    return null
  }

  const account = allRegisters.accounts.find(
    account => account.id === id
  );

  if(!account){
    return null
  }
  
  return account;

}

async function adjustBalanceAfterDeposit(allRegisters: Register, payload: Deposit) {
  
  const account = allRegisters.accounts.find(
    account => account.id === payload.destination.id
  );
  
  if (account) {
    account.balance += payload.destination.balance;
  }
  
}

async function adjustBalanceAfterWithdraw(allRegisters: Register, payload: Withdraw) {
  const account = allRegisters.accounts.find(
    account => account.id === payload.origin
  );

  if (account) {
    account.balance -= payload.amount;
  }  
}


async function adjustBalanceAfterTransfer(
  allRegisters: Register,
  payload: Transfer
): Promise<void> {

  const originAccount = allRegisters.accounts.find(
    account => account.id === payload.origin
  );

  const destinationAccount = allRegisters.accounts.find(
    account => account.id === payload.destination
  );

  if (!originAccount || !destinationAccount) {
    throw new Error("Non existing account");
  }

  if (originAccount.balance < payload.amount) {
    throw new Error("No balance");
  }

  originAccount.balance -= payload.amount;
  destinationAccount.balance += payload.amount;
}


async function createAccount(allRegisters: Register, event: Deposit) {
    
    const accountExists = allRegisters.accounts.some(
      account => account.id === event.destination.id
    );

    if (!accountExists) {
      allRegisters.accounts.push(event.destination);
    }  
}


export {
  createAccount,
  getAccountById,
  adjustBalanceAfterDeposit,
  adjustBalanceAfterTransfer,
  adjustBalanceAfterWithdraw,
};
