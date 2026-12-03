# GreenField JS SDK Next.js

Use [React](https://react.dev/) and [Next.js](https://nextjs.org/)

## WalletConnect setup

From `examples/nextjs`, run `cp .env.simple .env`. Create an app project in the
[WalletConnect Dashboard](https://dashboard.walletconnect.com), then set
`NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` in `.env` to your project's ID before starting or building
the demo.

## Usage case

* tx
  * [transfer](./examples/wallet/src/components/transfer/index.tsx)
  * [withdraw](./examples/wallet/src/components/withdraw/index.tsx)
  * [bucket](./examples/wallet/src/components/bucket/index.tsx)
  * [object](./examples/wallet/src/components/object/index.tsx)
* [query](./examples/wallet/src/components/withdraw/query.tsx)
