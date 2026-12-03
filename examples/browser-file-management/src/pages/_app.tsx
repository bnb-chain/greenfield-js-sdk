import { WALLETCONNECT_PROJECT_ID } from '@/config/env';
import { chains, publicClient, webSocketPublicClient } from '@/config/wallet';
import '@/styles/globals.css';
import {
  RainbowKitProvider,
  connectorsForWallets,
  getDefaultWallets,
} from '@rainbow-me/rainbowkit';
import type { AppProps } from 'next/app';
import { WagmiConfig, createConfig } from 'wagmi';
import '@rainbow-me/rainbowkit/styles.css';

const { wallets } = getDefaultWallets({
  projectId: WALLETCONNECT_PROJECT_ID,
  appName: 'greenfield js sdk demo',
  chains,
});

const connectors = connectorsForWallets([...wallets]);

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
