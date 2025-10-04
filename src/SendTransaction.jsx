import {
  SystemProgram,
  Transaction,
  LAMPORTS_PER_SOL,
  PublicKey,
} from "@solana/web3.js";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";

export const SendTransaction = () => {
  const wallet = useWallet();
  const { connection } = useConnection();
  const [add, setAdd] = useState("");
  const [amount, setAmount] = useState(0);
  const sendMoney = async () => {
    const transaction = new Transaction();
    transaction.add(
      SystemProgram.transfer({
        fromPubkey: wallet.publicKey,
        toPubkey: new PublicKey(add),
        lamports: amount * LAMPORTS_PER_SOL,
      })
    );
    await wallet.sendTransaction(transaction, connection);
    alert("Money sent");
    setAdd("");
    setAmount(0);
  };
  return (
    <div>
      <div className="text-2xl font-semibold">Send Money</div>
      <div className="mt-4 px-4 space-x-12">
        <input
          type="text"
          placeholder="receiver address"
          className="border-1 p-2"
          onChange={(e) => setAdd(e.target.value)}
          value={add}
        />
        <input
          type="text"
          placeholder="amount"
          className="border-1 p-2"
          onChange={(e) => setAmount(Number(e.target.value))}
          value={amount}
        />
        <button
          onClick={sendMoney}
          className="rounded-2xl bg-black px-6 py-3  cursor-pointer"
        >
          Send
        </button>
      </div>
    </div>
  );
};
