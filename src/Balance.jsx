import { useConnection } from "@solana/wallet-adapter-react";
import { useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useEffect, useState } from "react";

const Balance = () => {
  const { connection } = useConnection();
  const { publicKey } = useWallet();
  const [balance, setBalance] = useState(0);
  useEffect(() => {
    const  fetchBalance=async ()=> {
      if (publicKey) {
        const balanceLamport = await connection.getBalance(publicKey);
        setBalance(balanceLamport / LAMPORTS_PER_SOL);
      }
    }
    fetchBalance();
  }, [publicKey, connection]);
  return (
    <div className="text-center flex flex-row gap-12 items-center justify-center">
        <div className="text-lg md:text-2xl font-semibold">Your Current Balance is :</div>
      <div className="bg-indigo-900 px-4 py-2 rounded-2xl"><h1 className="text-lg md:text-2xl font-semibold">{balance}</h1></div>
    </div>
  );
};
export default Balance;
