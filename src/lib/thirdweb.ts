import { createThirdwebClient, defineChain } from "thirdweb";

const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID;

if (!clientId) {
  throw new Error("No client ID provided. Please set NEXT_PUBLIC_THIRDWEB_CLIENT_ID in your .env file.");
}

export const client = createThirdwebClient({
  clientId,
});

// Defining SKALE Nebula Mainnet with the specific Thirdweb RPC endpoint
export const chain = defineChain({
  id: 1482601649,
  rpc: "https://1482601649.rpc.thirdweb.com"
});

export const contractAddress = "0xd91ffe5e4b1e399dced1f9d62464996e0a2d9138";
