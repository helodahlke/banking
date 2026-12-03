import { Account } from "../interface/account.interface.js";

function adjustResponseToDeposit(account: any) {
  return {
   "destination": {
        "id": account.id,
        "balance": account.balance
    }
  };
}

function adjustResponseToWithdraw(account: any) {
  return {
    "origin": {
        "id": account.id,
        "balance": account.balance
    }
  };
}

function adjustResponseToTransfer(
  origin: Account,
  destination: Account
) {

  return {
    "origin": {"id": origin.id, "balance": origin.balance},
    "destination": {"id": destination.id, "balance": destination.balance}
  };
}

export {
    adjustResponseToDeposit,
    adjustResponseToTransfer,
    adjustResponseToWithdraw
}