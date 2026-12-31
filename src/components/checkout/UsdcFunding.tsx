// Only offer markets that deliver the underlying asset of this exact wrapper.
// In particular, USDC.e cannot be used interchangeably with native USDC.
const markets = [
  {
    id: 8453,
    name: "Base",
    wrapper: "0xd04383398dd2426297da660f9cca3d439af9ce1b",
    usdc: "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
  },
  {
    id: 42161,
    name: "Arbitrum",
    wrapper: "0xfc55f2854e74b4f42d01a6d3daac4c52d9dfdcff",
    usdc: "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
  },
];

type Props = {
  chainId?: number;
  wrapper: string;
  underlying?: string;
  wrappedBalance: bigint;
  realtimeBalance?: bigint;
  canSwapEth?: boolean;
  balance?: bigint;
};

export default function UsdcFunding({
  chainId,
  wrapper,
  underlying,
  wrappedBalance,
  realtimeBalance,
  canSwapEth,
  balance,
}: Props) {
  if (
    process.env.NEXT_PUBLIC_USDC_FUNDING !== "bitpont" ||
    // A missing account snapshot also renders as zero in the checkout. Require
    // the existing on-chain wrapper read to confirm the displayed balance.
    realtimeBalance !== BigInt(0) ||
    wrappedBalance !== BigInt(0) ||
    balance !== BigInt(0)
  ) {
    return null;
  }

  const market = markets.find(
    (item) =>
      item.id === chainId &&
      item.wrapper === wrapper.toLowerCase() &&
      item.usdc === underlying?.toLowerCase(),
  );
  if (!market) return null;

  const slug = market.name.toLowerCase();
  return (
    <details className="mt-4 fs-sm">
      <summary>Need USDC on {market.name}?</summary>
      <p className="my-2">
        Fund your own wallet on Bitpont. Check the recipient, minimum received
        and fees. Bitpont may earn a fee. Keep ETH for gas and return here to
        wrap USDC into USDCx once it arrives.
      </p>
      {canSwapEth && (
        <a
          className="d-block py-2"
          href={`https://www.bitpont.com/swap/${slug}/eth/usdc/#swap-workspace`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Swap ETH on {market.name} ↗
        </a>
      )}
      <a
        className="d-block py-2"
        href={`https://www.bitpont.com/bridge/solana/usdc/${slug}/usdc/#bridgeTicket`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Bridge USDC from Solana ↗
      </a>
      <a
        className="d-block py-2"
        href={`https://www.bitpont.com/bridge/evm-56/usdc/${slug}/usdc/#bridgeTicket`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Bridge Binance-Peg USDC from BNB Smart Chain ↗
      </a>
    </details>
  );
}
