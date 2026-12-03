import { chains, publicClient, RainbowTrustWalletConnector, webSocketPublicClient } from '@/config';
import { WALLETCONNECT_PROJECT_ID } from '@/config/env';
import '@/styles/globals.css';
import {
  connectorsForWallets,
  getDefaultWallets,
  RainbowKitProvider,
} from '@rainbow-me/rainbowkit';
import '@rainbow-me/rainbowkit/styles.css';
import { trustWallet } from '@rainbow-me/rainbowkit/wallets';
import type { AppProps } from 'next/app';
import { createConfig, WagmiConfig } from 'wagmi';

const projectId = WALLETCONNECT_PROJECT_ID;
const { wallets } = getDefaultWallets({
  projectId,
  appName: 'greenfield js sdk demo',
  chains,
});

const connectors = connectorsForWallets([
  ...wallets,
  // {
  //   groupName: 'Recommended',
  //   wallets: [
  //     trustWallet({ projectId, chains, shimDisconnect: true }),
  //     // RainbowTrustWalletConnector({ projectId, chains }),
  //   ],
  // },
]);

const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  webSocketPublicClient,
  publicClient,
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider modalSize="compact" chains={chains}>
        <Component {...pageProps} />
      </RainbowKitProvider>
    </WagmiConfig>
  );
}
