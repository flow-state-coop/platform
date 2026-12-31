import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import UsdcFunding from "./UsdcFunding";

const base = {
  chainId: 8453,
  canSwapEth: true,
  wrapper: "0xD04383398dD2426297da660F9CCA3d439AF9ce1b",
  underlying: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  balance: BigInt(0),
  wrappedBalance: BigInt(0),
  realtimeBalance: BigInt(0),
};
const arbitrum = {
  ...base,
  chainId: 42161,
  wrapper: "0xfc55f2854e74b4f42d01a6d3daac4c52d9dfdcff",
  underlying: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
};

afterEach(() => {
  vi.unstubAllEnvs();
  cleanup();
});

describe("USDC funding for distribution pools", () => {
  it.each([undefined, "other"])("stays hidden without opt-in (%s)", (flag) => {
    vi.stubEnv("NEXT_PUBLIC_USDC_FUNDING", flag);
    expect(render(<UsdcFunding {...base} />).container.childElementCount).toBe(
      0,
    );
  });

  it.each([
    { props: base, slug: "base" },
    { props: arbitrum, slug: "arbitrum" },
  ])("opens the two fixed $slug markets", ({ props, slug }) => {
    vi.stubEnv("NEXT_PUBLIC_USDC_FUNDING", "bitpont");
    render(<UsdcFunding {...props} />);
    const links = screen.getAllByRole("link", { hidden: true });
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      `https://www.bitpont.com/swap/${slug}/eth/usdc/#swap-workspace`,
      `https://www.bitpont.com/bridge/solana/usdc/${slug}/usdc/#bridgeTicket`,
      `https://www.bitpont.com/bridge/evm-56/usdc/${slug}/usdc/#bridgeTicket`,
    ]);
    for (const link of links) {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }
  });

  it.each([base, arbitrum])(
    "keeps the Solana route when ETH is unavailable or needed for gas on $chainId",
    (props) => {
      vi.stubEnv("NEXT_PUBLIC_USDC_FUNDING", "bitpont");
      const { rerender } = render(
        <UsdcFunding {...props} canSwapEth={undefined} />,
      );
      expect(screen.queryByText(/Swap ETH/)).toBeNull();
      expect(screen.getByText(/Bridge USDC from Solana/)).toBeTruthy();

      rerender(<UsdcFunding {...props} canSwapEth={true} />);
      expect(screen.getByText(/Swap ETH/)).toBeTruthy();

      rerender(<UsdcFunding {...props} canSwapEth={false} />);
      expect(screen.queryByText(/Swap ETH/)).toBeNull();
      expect(screen.getByText(/Bridge USDC from Solana/)).toBeTruthy();
    },
  );

  it("removes the links as soon as the on-chain balance changes", () => {
    vi.stubEnv("NEXT_PUBLIC_USDC_FUNDING", "bitpont");
    const { rerender } = render(<UsdcFunding {...base} />);
    expect(screen.getByText("Need USDC on Base?")).toBeTruthy();
    rerender(<UsdcFunding {...base} realtimeBalance={BigInt(1)} />);
    expect(screen.queryByText("Need USDC on Base?")).toBeNull();
    rerender(<UsdcFunding {...base} realtimeBalance={undefined} />);
    expect(screen.queryByText("Need USDC on Base?")).toBeNull();
    rerender(<UsdcFunding {...base} />);
    expect(screen.getByText("Need USDC on Base?")).toBeTruthy();
  });

  it.each([
    { chainId: 84532 },
    { chainId: 42161 },
    { wrapper: arbitrum.wrapper },
    { underlying: undefined },
    { underlying: "0xd9aaec86b65d86f6a7b5b1b0c42ffa531710b6ca" },
    { balance: undefined },
    { balance: BigInt(1) },
    { wrappedBalance: BigInt(1) },
    { realtimeBalance: undefined },
    { realtimeBalance: BigInt(1) },
    { realtimeBalance: BigInt(-1) },
  ])("ignores unsupported assets or balances %o", (override) => {
    vi.stubEnv("NEXT_PUBLIC_USDC_FUNDING", "bitpont");
    expect(
      render(<UsdcFunding {...base} {...override} />).container
        .childElementCount,
    ).toBe(0);
  });
});
