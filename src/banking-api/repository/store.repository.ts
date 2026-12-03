
import { readFile } from 'node:fs/promises';
import { writeFile } from 'node:fs/promises';
import { Register } from '../interface/event.interface.js';
import { createAccount,
    adjustBalanceAfterDeposit,
    adjustBalanceAfterTransfer,
    adjustBalanceAfterWithdraw,

} from '../services/operations.service.js';

import { Event } from '../interface/event.interface.js';
import { env } from '../config/env.js';

import { adjustResponseToDeposit, adjustResponseToTransfer, adjustResponseToWithdraw } from '../services/response-builder.service.js';

const dataPath = env.storePath;


async function validations(event: Event) {
 
  let allRegisters = await getAllRegisters();

  if(Object.keys(allRegisters).length === 0 &&
    event.type != "deposit"){
    throw new Error("No account")
  }

  let account;
  let formatResponse;
  
  if(event.type === "deposit"){
    const accountExists = allRegisters?.accounts?.some(
        account => account.id === event.destination
      ) ?? false;

    if (accountExists) {
      account = adjustBalanceAfterDeposit(allRegisters, event);
    } else {
      account = createAccount(allRegisters, event);
    }

    formatResponse = adjustResponseToDeposit(account)
  }

  if(event.type === "withdraw"){
    account = adjustBalanceAfterWithdraw(allRegisters, event)
    formatResponse = adjustResponseToWithdraw(account)
  }
 
  if(event.type === "transfer"){
  
    console.log(allRegisters)

    const { originAccount, destinationAccount} = adjustBalanceAfterTransfer(allRegisters, event)
    formatResponse = adjustResponseToTransfer(originAccount, destinationAccount)

  }

  allRegisters.events.push(event);

  return {
    registers: allRegisters, 
    formatResponse
  }
}


async function getAllRegisters(): Promise<Register> {
    
    const data = await readFile(dataPath, 'utf-8');
    let parsedData = JSON.parse(data);

    if (Object.keys(parsedData).length === 0) {
       parsedData = {
            accounts: [],
            events: []
        };
    }

    return parsedData;
}
async function resetData() {
    await writeFile(dataPath, JSON.stringify({}, null, 2))
  
}


async function save(event: Event){
 
  const { registers, formatResponse } = await validations(event)

  await writeFile(
    dataPath,
    JSON.stringify(registers, null, 2),
    'utf-8'
  );

  return formatResponse

}

export {
    save,
    getAllRegisters,
    resetData
}