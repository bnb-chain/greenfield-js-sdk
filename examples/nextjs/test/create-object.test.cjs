const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { runInNewContext } = require('node:vm');
const ts = require('typescript');

test('creates, simulates, signs and broadcasts an object before uploading the file', async () => {
  const calls = [];
  const address = '0x1111111111111111111111111111111111111111';
  const content = Uint8Array.of(1, 2, 3);
  const file = { type: 'text/plain', arrayBuffer: async () => content.buffer };
  const object = { bucketName: 'test-bucket', objectName: 'test-object' };
  const spInfo = { endpoint: 'https://storage.example' };
  const expectCheckSums = ['test-checksum'];
  const transactionHash = 'test-transaction-hash';
  const typedData = '{"message":"test"}';
  const signature = 'test-wallet-signature';
  const state = [file, object];

  const modules = {
    '@/client': {
      selectSp: async () => spInfo,
      client: {
        object: {
          createObject: async (params) => {
            calls.push('createObject');
            assert.equal(params.signType, 'authTypeV2');
            assert.equal(Object.hasOwn(params, 'privateKey'), false);
            assert.deepEqual(
              { ...params },
              {
                ...object,
                spInfo,
                contentLength: content.byteLength,
                expectCheckSums,
                fileType: file.type,
                creator: address,
                signType: 'authTypeV2',
              },
            );
            return {
              simulate: async ({ denom }) => {
                calls.push('simulate');
                assert.equal(denom, 'BNB');
                return { gasLimit: 42n, gasPrice: '3' };
              },
              broadcast: async ({ signTypedDataCallback, ...options }) => {
                calls.push('broadcast');
                assert.equal(Object.hasOwn(options, 'privateKey'), false);
                assert.deepEqual(
                  { ...options },
                  {
                    denom: 'BNB',
                    gasLimit: 42,
                    gasPrice: '3',
                    payer: address,
                    granter: '',
                  },
                );
                assert.equal(await signTypedDataCallback(address, typedData), signature);
                return { code: 0, transactionHash };
              },
            };
          },
          uploadObject: async (params) => {
            calls.push('uploadObject');
            assert.deepEqual(
              { ...params },
              {
                ...object,
                body: file,
                txnHash: transactionHash,
                endpoint: spInfo.endpoint,
                signType: 'authTypeV2',
              },
            );
            return { code: 0 };
          },
        },
      },
    },
    '@bnb-chain/greenfiled-file-handle': {
      FileHandler: {
        getPieceHashRoots: async (bytes) => {
          assert.deepEqual(Array.from(bytes), Array.from(content));
          return { contentLength: bytes.byteLength, expectCheckSums };
        },
      },
    },
    react: { useState: () => [state.shift()] },
    'react/jsx-runtime': require('react/jsx-runtime'),
    wagmi: {
      useAccount: () => ({
        address,
        connector: {
          getProvider: async () => ({
            request: async ({ method, params }) => {
              calls.push('wallet signing');
              assert.equal(method, 'eth_signTypedData_v4');
              assert.deepEqual(Array.from(params), [address, typedData]);
              return signature;
            },
          }),
        },
      }),
    },
  };

  const filename = join(__dirname, '../src/components/object/create/index.tsx');
  const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
    fileName: filename,
    compilerOptions: {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  });
  const exports = {};
  runInNewContext(
    outputText,
    {
      require: (name) => modules[name],
      exports,
      console: { log() {} },
      alert: (message) => assert.equal(message, 'success'),
    },
    { filename },
  );

  const fragment = exports.CreateObject().props.children;
  const button = fragment.props.children.find(
    (child) => child?.type === 'button' && child.props.children === 'create object and upload file',
  );
  assert.ok(button);
  await button.props.onClick();

  assert.deepEqual(calls, [
    'createObject',
    'simulate',
    'broadcast',
    'wallet signing',
    'uploadObject',
  ]);
});
