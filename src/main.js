import 'globalthis-polyfill';
import process from 'process/browser';
window.process = process;

// Phần code Web3Auth của bạn bắt đầu từ đây
import { Web3Auth } from "@web3auth/modal";

const CLIENT_ID = "BE2wA-hds2mWc5vUq3VLB--ZqI4UZbQ7O7DK0U9O_0kPtB8Fi1zX6h8vGkV7lG"; // devnet test id

const out = (v) => { document.getElementById('output').textContent = v; };

function makeChainConfig(chainValue) {
  const [ns, idOrNet] = chainValue.split(':');
  if (ns === 'eip155') {
    const chainId = idOrNet;
    const rpcTarget = chainId === '0x1' ? 'https://rpc.ankr.com/eth' : 'https://rpc.ankr.com/eth_goerli';
    return { chainNamespace: 'eip155', chainId, rpcTarget };
  } else if (ns === 'solana') {
    const rpcTarget = idOrNet === 'mainnet' ? 'https://api.mainnet-beta.solana.com' : 'https://api.devnet.solana.com';
    return { chainNamespace: 'solana', rpcTarget };
  }
  throw new Error('Unsupported chain');
}

let web3auth = null;
let provider = null;

async function initForChain(chainValue) {
  const chainConfig = makeChainConfig(chainValue);
  web3auth = new Web3Auth({
    clientId: CLIENT_ID,
    web3AuthNetwork: 'sapphire_devnet',
    chainConfig
  });
  await web3auth.initModal();
}

document.getElementById('login').addEventListener('click', async () => {
  try {
    out('Initializing...');
    const chainValue = document.getElementById('chain').value;
    await initForChain(chainValue);
    provider = await web3auth.connect();
    const user = await web3auth.getUserInfo();
    out('Connected\n\nuser:\n' + JSON.stringify(user, null, 2) + '\n\nprovider:' + (provider ? provider.constructor?.name || typeof provider : 'null'));
    document.getElementById('logout').disabled = false;
  } catch (e) {
    console.error(e);
    out('Error: ' + (e?.message || e));
  }
});

document.getElementById('logout').addEventListener('click', async () => {
  try {
    if (web3auth) await web3auth.logout();
    web3auth = null;
    provider = null;
    out('Logged out');
    document.getElementById('logout').disabled = true;
  } catch (e) {
    console.error(e);
    out('Logout error: ' + (e?.message || e));
  }
});