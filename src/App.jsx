import React from "react";
import {
  WalletProvider,
  ConnectionProvider,
} from "@solana/wallet-adapter-react";
import {
  WalletDisconnectButton,
  WalletModalProvider,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import AirDrop from "./AirDrop";
import "@solana/wallet-adapter-react-ui/styles.css";
import Balance from "./Balance";
import { SendTransaction } from "./SendTransaction";

const App = () => {
  return (
    <ConnectionProvider endpoint="https://solana-devnet.g.alchemy.com/v2/DLxc8Y4rL9WqiNaU4JsCS">
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <h1 className="text-3xl font-bold  text-center pt-8">
            Decentralized App
          </h1>
          <div className="flex justify-center pr-8 pt-8 gap-32">
            <AirDrop />
            <div className="mt-24">
              <WalletMultiButton />
            </div>
          </div>
          {/* <WalletDisconnectButton/> */}
          <div className="flex justify-center gap-12 flex-col items-center">
         
            <Balance />
            <SendTransaction />
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};

export default App;
