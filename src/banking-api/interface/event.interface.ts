import { Account } from './account.interface.js' 

export interface Register {
  accounts: Account[],
  events: Event[]
}


export interface Deposit {
  type: "deposit",
  destination: string,
  amount: number

}

export interface Withdraw {
  type: "withdraw",
  origin: string,
  amount: number
}

export interface Transfer {
  type: "transfer",
  origin: string,
  amount: number,
  destination: string

}

export type Event = Deposit | Withdraw | Transfer;

