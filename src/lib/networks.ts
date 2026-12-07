import { Chain } from "viem";
import { arbitrum, base, celo, optimism, optimismSepolia } from "viem/chains";
import { Network } from "@/types/network";

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";
const SPLITTER_FACTORY_NOT_DEPLOYED = "0x";
const FLOW_STATE_SAFE = "0x0d9d26375b882e0ddb38a781a40e80945e3d0b9b";

const GRAPH_API_KEY = process.env.NEXT_PUBLIC_GRAPH_API_KEY ?? "";

if (!GRAPH_API_KEY) {
  console.warn(
    "NEXT_PUBLIC_GRAPH_API_KEY is not set: The Graph Network subgraph queries will fail",
  );
}

const graphNetworkSubgraph = (subgraphId: string) =>
  `https://gateway.thegraph.com/api/${GRAPH_API_KEY}/subgraphs/id/${subgraphId}`;

function isSplitterFactoryDeployed(network: Network | undefined): boolean {
  if (!network) return false;
  const addr = network.superAppSplitterFactory;
  return addr !== SPLITTER_FACTORY_NOT_DEPLOYED && addr !== ZERO_ADDRESS;
}

const FLOW_COUNCIL_NETWORK_LABELS: ReadonlySet<string> = new Set([
  "arbitrum-one",
  "base",
  "celo",
  "optimism",
  "optimism-sepolia",
]);

function isFlowCouncilNetwork(network: Network | undefined): boolean {
  if (!network) return false;
  return FLOW_COUNCIL_NETWORK_LABELS.has(network.label);
}

const VIEM_CHAINS_BY_ID: Record<number, Chain> = {
  [arbitrum.id]: arbitrum,
  [base.id]: base,
  [celo.id]: celo,
  [optimism.id]: optimism,
  [optimismSepolia.id]: optimismSepolia,
};

function getViemChain(chainId: number): Chain {
  const chain = VIEM_CHAINS_BY_ID[chainId];
  if (!chain) {
    throw new Error(
      `Unsupported chainId ${chainId}: missing from VIEM_CHAINS_BY_ID`,
    );
  }
  return chain;
}

const networks: Network[] = [
  {
    id: 42161,
    name: "Arbitrum One",
    label: "arbitrum-one",
    icon: "/arb.svg",
    rpcUrl: "https://arb1.arbitrum.io/rpc",
    blockExplorer: "https://arbiscan.io/",
    explorerApi: "https://arbitrum.blockscout.com/api",
    superfluidExplorer: "https://explorer.superfluid.finance/arbitrum-one",
    superfluidDashboard: "https://app.superfluid.finance",
    superfluidSubgraph:
      "https://subgraph-endpoints.superfluid.dev/arbitrum-one/protocol-v1",
    onRampLabel: "arbitrum",
    flowSplitter: "0xCbA99f104D17D06Ce4C80Be143f29b6fd44D3Ce9",
    flowSplitterSubgraph: graphNetworkSubgraph(
      "XPmU91HwWpLGKqokzhpsktuUn5QmRVSBFehfkpFT572",
    ),
    flowCouncilFactory: "0x589232342bfeCb372dbbc01d17e8D112a27fF125",
    flowCouncilSubgraph: graphNetworkSubgraph(
      "5ia6BcTaQvPZAegF5yZLzATK5XpapgNMgqNPbaRp8RK5",
    ),
    superfluidHost: "0xCf8Acb4eF033efF16E8080aed4c7D5B9285D2192",
    recipientSuperappFactory: "0x7C959499F285E8Ca70EfDC46afD15C36A58c087a",
    allo: "0x1133eA7Af70876e64665ecD07C0A0476d09465a1",
    alloRegistry: "0x4AAcca72145e1dF2aeC137E1f3C5E3D75DB8b5f3",
    gda: "0x1e299701792a2aF01408B122419d65Fd2dF0Ba02",
    gdaForwarder: "0x6DA13Bde224A05a288748d857b9e7DDEffd1dE08",
    cfaForwarder: "0xcfA132E353cB4E398080B9700609bb008eceB125",
    superAppSplitterFactory: "0x80F471302dc0e3D7ADc09C3808b9CB2b7C76232b",
    splitterFeeAdmin: FLOW_STATE_SAFE,
    tokens: [
      {
        symbol: "ETHx",
        address: "0xe6c8d111337d0052b9d88bf5d7d55b7f8385acd3",
        icon: "/eth.png",
      },
      {
        symbol: "ARBx",
        address: "0xB3EDb2F90fEc1Bf1F872a9ef143cfd614773Ad04",
        icon: "/arb.svg",
      },
      {
        symbol: "USDCx",
        address: "0xfc55f2854e74b4f42d01a6d3daac4c52d9dfdcff",
        icon: "/usdc.png",
      },
      {
        symbol: "USND",
        address: "0xCE0b686E0Aab25132937cF176f44AccE110cCd7f",
        icon: "/usnd.svg",
      },
    ],
  },
  {
    id: 8453,
    name: "Base",
    label: "base",
    icon: "/base.svg",
    blockExplorer: "https://basescan.org",
    explorerApi: "https://base.blockscout.com/api",
    // publicnode bills eth_getTransactionReceipt as an archive call and refuses
    // it without a token, even for a block mined seconds ago, which breaks
    // every receipt read on this chain. Any replacement must serve receipts.
    rpcUrl: "https://mainnet.base.org",
    superfluidExplorer: "https://explorer.superfluid.finance/base-mainnet",
    superfluidDashboard: "https://app.superfluid.finance",
    superfluidSubgraph:
      "https://subgraph-endpoints.superfluid.dev/base-mainnet/protocol-v1",
    onRampLabel: "base",
    flowSplitter: "0x25B64C200cf3362BaC6961353D38A1dbEB42e60E",
    flowSplitterSubgraph: graphNetworkSubgraph(
      "6YjyTReJD2e7nksGyqhPA3VWTkAP2sUxqycAMP5MqNjv",
    ),
    flowCouncilFactory: "0x589232342bfeCb372dbbc01d17e8D112a27fF125",
    flowCouncilSubgraph: graphNetworkSubgraph(
      "9CgZ7PHVidLD1cxQ8cHbe7jcUxHBbuBS6JQXPhPUjAEo",
    ),
    superfluidHost: "0x4C073B3baB6d8826b8C5b229f3cfdC1eC6E47E74",
    recipientSuperappFactory: "0xf29933097dFC1456e8B3d934d89D90e6bbED76e5",
    allo: "0x1133eA7Af70876e64665ecD07C0A0476d09465a1",
    alloRegistry: "0x4AAcca72145e1dF2aeC137E1f3C5E3D75DB8b5f3",
    gda: "0xfE6c87BE05feDB2059d2EC41bA0A09826C9FD7aa",
    gdaForwarder: "0x6DA13Bde224A05a288748d857b9e7DDEffd1dE08",
    cfaForwarder: "0xcfA132E353cB4E398080B9700609bb008eceB125",
    superAppSplitterFactory: "0x80F471302dc0e3D7ADc09C3808b9CB2b7C76232b",
    splitterFeeAdmin: FLOW_STATE_SAFE,
    tokens: [
      {
        symbol: "ETHx",
        address: "0x46fd5cfB4c12D87acD3a13e92BAa53240C661D93",
        icon: "/eth.png",
      },
      {
        symbol: "USDCx",
        address: "0xD04383398dD2426297da660F9CCA3d439AF9ce1b",
        icon: "/usdc.png",
      },
    ],
  },
  {
    id: 42220,
    name: "Celo",
    label: "celo",
    icon: "/celo.svg",
    blockExplorer: "https://celoscan.io",
    explorerApi: "https://celo.blockscout.com/api",
    rpcUrl: "https://forno.celo.org",
    superfluidExplorer: "https://explorer.superfluid.finance/celo",
    superfluidDashboard: "https://app.superfluid.finance",
    superfluidSubgraph:
      "https://subgraph-endpoints.superfluid.dev/celo-mainnet/protocol-v1",
    onRampLabel: "celo",
    flowSplitter: "0x0e9ddfd2ffdb0ba1ac3340d865193a7b6d4ea147",
    flowSplitterSubgraph:
      "https://api.goldsky.com/api/public/project_cmbkdj2bd7cr601uwafoe4u3y/subgraphs/flow-splitter-celo/v0.0.3/gn",
    flowCouncilFactory: "0x589232342bfeCb372dbbc01d17e8D112a27fF125",
    flowCouncilSubgraph:
      "https://api.goldsky.com/api/public/project_cmbkdj2bd7cr601uwafoe4u3y/subgraphs/flow-council-celo/v0.4.2/gn",
    superfluidHost: "0xA4Ff07cF81C02CFD356184879D953970cA957585",
    recipientSuperappFactory: "0x30093246dE28629d3840e0493c12bc5EE0041103",
    allo: "0x1133eA7Af70876e64665ecD07C0A0476d09465a1",
    alloRegistry: "0x4AAcca72145e1dF2aeC137E1f3C5E3D75DB8b5f3",
    gda: "0x308b7405272d11494716e30C6E972DbF6fb89555",
    gdaForwarder: "0x6DA13Bde224A05a288748d857b9e7DDEffd1dE08",
    cfaForwarder: "0xcfA132E353cB4E398080B9700609bb008eceB125",
    superAppSplitterFactory: "0x80F471302dc0e3D7ADc09C3808b9CB2b7C76232b",
    splitterFeeAdmin: FLOW_STATE_SAFE,
    tokens: [
      {
        symbol: "G$",
        address: "0x62B8B11039FcfE5aB0C56E502b1C372A3d2a9c7A",
        icon: "/good-dollar.png",
      },
      {
        symbol: "CELOx",
        address: "0x671425Ae1f272Bc6F79beC3ed5C4b00e9c628240",
        icon: "/celo.svg",
      },
    ],
  },
  {
    id: 10,
    name: "Optimism",
    label: "optimism",
    icon: "/optimism.svg",
    rpcUrl: "https://optimism-rpc.publicnode.com",
    blockExplorer: "https://optimistic.etherscan.io",
    explorerApi: "https://explorer.optimism.io/api",
    superfluidExplorer: "https://explorer.superfluid.finance/optimism-mainnet",
    superfluidDashboard: "https://app.superfluid.finance",
    superfluidSubgraph:
      "https://subgraph-endpoints.superfluid.dev/optimism-mainnet/protocol-v1",
    onRampLabel: "optimism",
    flowSplitter: "0x25B64C200cf3362BaC6961353D38A1dbEB42e60E",
    flowSplitterSubgraph: graphNetworkSubgraph(
      "72GBzxX4BookcpjAybQMyuUMfm3gKCoueX5JHBnTt56j",
    ),
    flowCouncilFactory: "0x589232342bfeCb372dbbc01d17e8D112a27fF125",
    flowCouncilSubgraph: graphNetworkSubgraph(
      "ALonwCxpffeK1yBRj8ficdCJMcG5Xna1PuF3qgMMBFf2",
    ),
    superfluidHost: "0x567c4B141ED61923967cA25Ef4906C8781069a10",
    recipientSuperappFactory: "0xC0d7774AbdFBD9a30BcC1b53E1A6D90d5804d934",
    allo: "0x1133eA7Af70876e64665ecD07C0A0476d09465a1",
    alloRegistry: "0x4AAcca72145e1dF2aeC137E1f3C5E3D75DB8b5f3",
    gda: "0x68Ae17fa7a31b86F306c383277552fd4813b0d35",
    gdaForwarder: "0x6DA13Bde224A05a288748d857b9e7DDEffd1dE08",
    cfaForwarder: "0xcfA132E353cB4E398080B9700609bb008eceB125",
    superAppSplitterFactory: "0x80F471302dc0e3D7ADc09C3808b9CB2b7C76232b",
    splitterFeeAdmin: FLOW_STATE_SAFE,
    tokens: [
      {
        symbol: "ETHx",
        address: "0x4ac8bD1bDaE47beeF2D1c6Aa62229509b962Aa0d",
        icon: "/eth.png",
      },
      {
        symbol: "OPx",
        address: "0x1828Bff08BD244F7990edDCd9B19cc654b33cDB4",
        icon: "/optimism.svg",
      },
      {
        symbol: "USDC.ex",
        address: "0x8430F084B939208E2eDEd1584889C9A66B90562f",
        icon: "/usdc.png",
      },
      {
        symbol: "USDGLOx",
        address: "0x9F41d0AA24E599fd8D0c180Ee3C0F609dc41c622",
        icon: "/usdglo.png",
      },
    ],
  },
  {
    id: 11155420,
    name: "OP Sepolia",
    label: "optimism-sepolia",
    icon: "/optimism.svg",
    rpcUrl: "https://optimism-sepolia-rpc.publicnode.com",
    blockExplorer: "https://sepolia-optimism.etherscan.io",
    explorerApi: "https://testnet-explorer.optimism.io/api",
    superfluidExplorer: "https://explorer.superfluid.finance/optimism-sepolia",
    superfluidDashboard: "https://app.superfluid.finance",
    superfluidSubgraph:
      "https://subgraph-endpoints.superfluid.dev/optimism-sepolia/protocol-v1",
    onRampLabel: "optimism",
    flowSplitter: "0xd53B8Bed28E122eA20dCC90d3991a614EC163a21",
    flowSplitterSubgraph:
      "https://api.goldsky.com/api/public/project_cm2vlxq9s82qo01xtc11y9stm/subgraphs/flow-splitter-optimism-sepolia/v0.0.3/gn",
    flowCouncilFactory: "0xDD1a61127d910e6a7CD71788F0Ebb5A46DFDB424",
    flowCouncilSubgraph:
      "https://api.goldsky.com/api/public/project_cm2vlxq9s82qo01xtc11y9stm/subgraphs/flow-council-optimism-sepolia/v0.4.2/gn",
    superfluidHost: "0xd399e2Fb5f4cf3722a11F65b88FAB6B2B8621005",
    recipientSuperappFactory: "0x77F9A5D05e37B0c1DAEbB425bf2C69Fa8d9BEF90",
    allo: "0x1133eA7Af70876e64665ecD07C0A0476d09465a1",
    alloRegistry: "0x4AAcca72145e1dF2aeC137E1f3C5E3D75DB8b5f3",
    cfaForwarder: "0xcfA132E353cB4E398080B9700609bb008eceB125",
    gda: "0xd453d38A001B47271488886532f1CCeAbf0c7eF3",
    gdaForwarder: "0x6DA13Bde224A05a288748d857b9e7DDEffd1dE08",
    superAppSplitterFactory: "0x11a295213E878cEe7EDBB40298a84d3e0d602fE7",
    tokens: [
      {
        symbol: "ETHx",
        address: "0x0043d7c85C8b96a49A72A92C0B48CdC4720437d7",
        icon: "/eth.png",
      },
      {
        symbol: "fDAIx",
        address: "0xD6FAF98BeFA647403cc56bDB598690660D5257d2",
        icon: "/dai.png",
      },
      {
        symbol: "F(S)",
        address: "0xf74EB650D8A806b92618d9E90A7E157C255c6406",
        icon: "/optimism.svg",
      },
    ],
  },
];

export {
  networks,
  isSplitterFactoryDeployed,
  isFlowCouncilNetwork,
  getViemChain,
};
