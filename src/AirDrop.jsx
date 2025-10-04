import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

const AirDrop = () => {
  const wallet = useWallet();
  const {connection}=useConnection()
  const [amount, setAmount] = useState(1);

  const sendAirdropToUser = async () => {
      if(wallet.publicKey){
         const signature=await connection.requestAirdrop(wallet.publicKey,amount*LAMPORTS_PER_SOL)
         alert("Airdrop sent"+signature)
         setAmount(1)
      }
  }
  return (
    <div className="m-8 p-4">
      <h1 className="text-3xl font-bold">Air Drop</h1>
      <div className="py-4 space-x-12">
        <input
          type="text"
          placeholder="amount"
          className="border-1 outline-0 py-1 px-2"
          onChange={(e) => setAmount(Number(e.target.value))}
          value={amount}

        />
        <button
          onClick={sendAirdropToUser}
   
          className="bg-black text-white px-4 py-2 rounded-2xl cursor-pointer"
        >
          Airdrop
        </button>
      </div>
    </div>
  );
};
export default AirDrop;
