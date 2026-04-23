import Filestorage from "@skalenetwork/filestorage.js";
import { providers } from "ethers"; // Depending on how we connect, ethers might be needed, or we just use Thirdweb.
// Note: Thirdweb v5 might use a different approach than ethers, but filestorage.js typically takes a web3Provider or URL.

export const SKALE_RPC_URL = "https://mainnet.skalenodes.com/fs/nebula"; // Specific Nebula FS Endpoint

let filestorage: Filestorage | null = null;

export const getFilestorage = () => {
  if (!filestorage) {
    filestorage = new Filestorage(SKALE_RPC_URL, true);
  }
  return filestorage;
};

export const uploadToSkale = async (
  address: string,
  filePath: string,
  fileBuffer: Buffer,
  privateKey?: string
) => {
  try {
    const fs = getFilestorage();
    let storagePath;
    if (privateKey) {
      storagePath = await fs.uploadFile(address, filePath, fileBuffer, privateKey);
    } else {
      // If external signing (MetaMask etc), we need provider access
      storagePath = await fs.uploadFile(address, filePath, fileBuffer);
    }
    return storagePath;
  } catch (error) {
    console.error("Error uploading to SKALE:", error);
    throw error;
  }
};
