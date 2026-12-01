
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { writeFile } from 'node:fs/promises';
import { Register } from '../interface/event.interface.js';
import { createAccount,
    adjustBalanceAfterDeposit,
    adjustBalanceAfterTransfer,
    adjustBalanceAfterWithdraw,

} from '../services/operations.service.js';

import { Event } from '../interface/event.interface.js';
import { parse } from 'node:path';

async function validations(event: Event) {
 
  let allRegisters = await getAllRegisters();

  if(event.type === "deposit"){
    createAccount(allRegisters, event)
    adjustBalanceAfterDeposit(allRegisters, event) 
  }

  if(event.type === "withdraw"){
    adjustBalanceAfterWithdraw(allRegisters, event)
  }
 
  if(event.type === "transfer"){
    adjustBalanceAfterTransfer(allRegisters, event)
  }

  allRegisters.events.push(event);
  return allRegisters
}

const dataPath = fileURLToPath(
  new URL('../data/store.json', import.meta.url)
);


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
 
  const registersToSave = await validations(event)

  await writeFile(
    dataPath,
    JSON.stringify(registersToSave, null, 2),
    'utf-8'
  );

}

export {
    save,
    getAllRegisters,
    resetData
}