import getConfig from 'next/config';

const { publicRuntimeConfig } = getConfig();
const {
  NEXT_PUBLIC_GRPC_URL,
  NEXT_PUBLIC_GREENFIELD_RPC_URL,
  NEXT_PUBLIC_GREEN_CHAIN_ID,
  NEXT_PUBLIC_BSC_RPC_URL,
  NEXT_PUBLIC_BSC_CHAIN_ID,
  NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID,
} = publicRuntimeConfig || {};

const walletConnectProjectId: string | undefined = NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID?.trim();
if (!walletConnectProjectId) {
  throw new Error(
    'Set NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID in examples/browser-file-management/.env.',
  );
}

export const WALLETCONNECT_PROJECT_ID = walletConnectProjectId;
export const GRPC_URL = NEXT_PUBLIC_GRPC_URL;
export const GREENFIELD_RPC_URL = NEXT_PUBLIC_GREENFIELD_RPC_URL;
export const GREEN_CHAIN_ID = parseInt(NEXT_PUBLIC_GREEN_CHAIN_ID);
export const BSC_RPC_URL = NEXT_PUBLIC_BSC_RPC_URL;
export const BSC_CHAIN_ID = parseInt(NEXT_PUBLIC_BSC_CHAIN_ID);
