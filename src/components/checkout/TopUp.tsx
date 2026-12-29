import { formatEther } from "viem";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import Image from "next/image";
import Card from "react-bootstrap/Card";
import Accordion from "react-bootstrap/Accordion";
import Stack from "react-bootstrap/Stack";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import { Step } from "@/types/checkout";
import { Network } from "@/types/network";
import { Token } from "@/types/token";
import { useMediaQuery } from "@/hooks/mediaQuery";
import UsdcFunding from "./UsdcFunding";
import {
  TimeInterval,
  fromTimeUnitsToSeconds,
  formatNumber,
  roundWeiAmount,
} from "@/lib/utils";

export type TopUpProps = {
  step: Step;
  setStep: (step: Step) => void;
  newFlowRate: string;
  wrapAmount: string;
  isFundingDistributionPool?: boolean;
  isEligible?: boolean;
  superTokenBalance: bigint;
  minEthBalance: number;
  suggestedTokenBalance: bigint;
  hasSufficientEthBalance: boolean;
  hasSufficientTokenBalance: boolean;
  hasSuggestedTokenBalance: boolean;
  ethBalance?: { value: bigint; formatted: string; symbol: string };
  underlyingTokenBalance?: { value: bigint; formatted: string; symbol: string };
  underlyingTokenAddress?: string;
  realtimeSuperTokenBalance?: bigint;
  canSwapEth?: boolean;
  network?: Network;
  superTokenInfo: Token;
  isSuperTokenPure: boolean;
};

export default function TopUp(props: TopUpProps) {
  const {
    step,
    setStep,
    newFlowRate,
    wrapAmount,
    isFundingDistributionPool,
    isEligible,
    superTokenBalance,
    suggestedTokenBalance,
    minEthBalance,
    hasSufficientEthBalance,
    hasSufficientTokenBalance,
    hasSuggestedTokenBalance,
    ethBalance,
    underlyingTokenBalance,
    network,
    superTokenInfo,
    isSuperTokenPure,
  } = props;

  const { address } = useAccount();
  const { openConnectModal } = useConnectModal();
  const { isMobile } = useMediaQuery();

  const isUnderlyingTokenNative = underlyingTokenBalance?.symbol === "ETH";

  return (
    <Card className="bg-lace-100 rounded-0 border-0 border-bottom border-white">
      <Button
        variant="transparent"
        className="d-flex gap-3 p-4 border-0 rounded-0 shadow-none text-secondary fs-lg fw-semi-bold"
        onClick={() => setStep(Step.TOP_UP)}
        style={{
          pointerEvents:
            step === Step.SELECT_AMOUNT ||
            step === Step.TOP_UP ||
            step === Step.SUCCESS
              ? "none"
              : "auto",
        }}
      >
        <Badge
          pill
          as="div"
          className={`d-flex justify-content-center p-0
                    ${
                      step === Step.SELECT_AMOUNT
                        ? "bg-secondary"
                        : step === Step.TOP_UP
                          ? "bg-primary"
                          : "bg-info"
                    }`}
          style={{
            width: 28,
            height: 28,
          }}
        >
          {step !== Step.SELECT_AMOUNT && step !== Step.TOP_UP ? (
            <Image
              src="/success.svg"
              alt="done"
              width={16}
              height={16}
              className="m-auto"
            />
          ) : (
            <Card.Text
              className="m-auto text-light"
              style={{ fontFamily: "Helvetica" }}
            >
              2
            </Card.Text>
          )}
        </Badge>
        <Card.Text className="m-0 fs-lg fw-semi-bold">{Step.TOP_UP}</Card.Text>
      </Button>
      <Accordion.Collapse eventKey={Step.TOP_UP} className="p-4 pt-0">
        <>
          <Card.Text className="small mb-4">
            {isSuperTokenPure ? (
              <>
                Make sure you have enough {ethBalance?.symbol} for gas and{" "}
                {superTokenInfo.symbol} to fund your stream. We recommend having
                at least 3 months of {superTokenInfo.symbol} to stream.
              </>
            ) : (
              <>
                Make sure you have enough {ethBalance?.symbol}{" "}
                {!isUnderlyingTokenNative
                  ? `and ${underlyingTokenBalance?.symbol}`
                  : ""}{" "}
                to pay for gas and to fund your stream. We recommend having at
                least 3 months of{" "}
                {isUnderlyingTokenNative
                  ? ethBalance?.symbol
                  : underlyingTokenBalance?.symbol}{" "}
                to stream.
              </>
            )}
          </Card.Text>
          {isSuperTokenPure ? (
            <Stack
              direction={isMobile ? "vertical" : "horizontal"}
              gap={3}
              className="justify-content-center"
            >
              <Stack
                direction="vertical"
                gap={3}
                className="align-items-center flex-grow-0 px-3 py-4 rounded-4 bg-white"
                style={{ width: isMobile ? "100%" : "50%" }}
              >
                <Card.Text className="m-0 small">
                  {ethBalance?.symbol ?? "ETH"}:
                </Card.Text>
                <Card.Text
                  className={`d-flex align-items-center gap-2 m-0 fw-semi-bold ${
                    hasSufficientEthBalance ? "" : "text-danger"
                  }`}
                >
                  {ethBalance
                    ? formatNumber(Number(ethBalance.formatted))
                    : "0"}
                  {hasSufficientEthBalance && (
                    <Image
                      src="/success.svg"
                      alt="success"
                      width={18}
                      height={18}
                    />
                  )}
                </Card.Text>
                <Card.Text as="small" className="m-0 text-center">
                  Suggested {minEthBalance}
                  <br />
                  <br />
                </Card.Text>
                <Button
                  variant="link"
                  href="https://app.across.to/bridge"
                  target="_blank"
                  className="w-100 bg-secondary text-decoration-none rounded-4 py-4 text-light fw-semi-bold overflow-hidden"
                >
                  <Card.Text className="m-0 text-truncate">
                    Bridge to {network?.name}
                  </Card.Text>
                </Button>
              </Stack>
              <Stack
                direction="vertical"
                gap={3}
                className="align-items-center bg-white px-3 py-4 rounded-4"
                style={{ width: isMobile ? "100%" : "50%" }}
              >
                <Card.Text className="m-0 small">
                  {superTokenInfo.symbol}:
                </Card.Text>
                <Card.Text
                  className={`d-flex align-items-center gap-2 m-0 fw-semi-bold text-truncate ${
                    hasSuggestedTokenBalance
                      ? ""
                      : superTokenBalance === BigInt(0)
                        ? "text-danger"
                        : "text-warning"
                  }`}
                >
                  {formatNumber(Number(formatEther(superTokenBalance)))}
                  {hasSuggestedTokenBalance && (
                    <Image
                      src="/success.svg"
                      alt="success"
                      width={18}
                      height={18}
                    />
                  )}
                </Card.Text>
                <Card.Text as="small" className="fs-sm m-0 text-center">
                  Suggested{" "}
                  {formatNumber(
                    Number(roundWeiAmount(suggestedTokenBalance, 6)),
                  )}
                  +
                  <br />
                  <span style={{ fontSize: "0.8rem" }}>(3 months stream)</span>
                </Card.Text>
                <Button
                  variant="link"
                  href={`https://jumper.exchange/?fromChain=${network?.id ?? ""}&fromToken=0x0000000000000000000000000000000000000000&toChain=${network?.id ?? ""}&toToken=${superTokenInfo.address}`}
                  target="_blank"
                  className="w-100 bg-primary text-decoration-none py-4 rounded-4 text-light fw-semi-bold"
                >
                  Get {superTokenInfo.symbol}
                </Button>
              </Stack>
            </Stack>
          ) : isUnderlyingTokenNative ? (
            <Stack
              direction="vertical"
              gap={3}
              className="align-items-center m-auto px-3 py-4 rounded-4 fs-lg border border-gray"
              style={{ width: isMobile ? "100%" : "50%" }}
            >
              {!underlyingTokenBalance ? (
                <Card.Text className="m-0 small">
                  {superTokenInfo.symbol}:
                </Card.Text>
              ) : (
                <Card.Text className="m-0 small">
                  {underlyingTokenBalance?.symbol ?? "N/A"} +{" "}
                  {superTokenInfo.symbol}:
                </Card.Text>
              )}
              <Card.Text
                className={`d-flex align-items-center gap-1 m-0 fw-semi-bold text-truncate ${
                  hasSuggestedTokenBalance
                    ? ""
                    : (underlyingTokenBalance &&
                          underlyingTokenBalance.value + superTokenBalance ===
                            BigInt(0)) ||
                        (!underlyingTokenBalance &&
                          superTokenBalance === BigInt(0))
                      ? "text-danger"
                      : "text-warning"
                }`}
              >
                {formatNumber(
                  Number(
                    formatEther(
                      (underlyingTokenBalance?.value ?? BigInt(0)) +
                        superTokenBalance,
                    ),
                  ),
                )}
                {hasSuggestedTokenBalance && (
                  <Image
                    src="/success.svg"
                    alt="success"
                    width={18}
                    height={18}
                  />
                )}
              </Card.Text>
              <Card.Text as="small" className="m-0 text-center">
                Suggested{" "}
                {formatNumber(Number(roundWeiAmount(suggestedTokenBalance, 6)))}
                +
                <br />
                <span style={{ fontSize: "0.8rem" }}>(3 months stream)</span>
              </Card.Text>
              <Button
                variant="link"
                href="https://app.across.to/bridge"
                target="_blank"
                className="w-100 bg-secondary text-decoration-none rounded-4 py-4 text-light fw-semi-bold overflow-hidden"
              >
                <Card.Text className="m-0 text-truncate">
                  Bridge to {network?.name}
                </Card.Text>
              </Button>
              <Button
                variant="link"
                onClick={(e) => {
                  if (!address) {
                    e.preventDefault();

                    if (openConnectModal) {
                      openConnectModal();
                    }
                  }
                }}
                href={`https://pay.coinbase.com/buy/select-asset?appId=36e18bf4-7c5c-416f-a0a1-7eab5d8453e7&addresses={"${address}":["${network?.onRampLabel ?? "base"}"]}&assets=["ETH"]&presetFiatAmount=25`}
                target="_blank"
                className="w-100 bg-primary text-decoration-none py-4 rounded-4 text-light fw-semi-bold"
              >
                Buy {ethBalance?.symbol ?? "ETH"}
              </Button>
            </Stack>
          ) : (
            <>
              <Stack
                direction={isMobile ? "vertical" : "horizontal"}
                gap={3}
                className="justify-content-center"
              >
                <Stack
                  direction="vertical"
                  gap={3}
                  className="align-items-center flex-grow-0 px-3 py-4 rounded-4 bg-white"
                  style={{ width: isMobile ? "100%" : "50%" }}
                >
                  <Card.Text className="m-0 small">
                    {ethBalance?.symbol ?? "ETH"}:
                  </Card.Text>
                  <Card.Text
                    className={`d-flex align-items-center gap-2 m-0 fw-semi-bold ${
                      hasSufficientEthBalance ? "" : "text-danger"
                    }`}
                  >
                    {ethBalance
                      ? formatNumber(Number(ethBalance.formatted))
                      : "0"}
                    {hasSufficientEthBalance && (
                      <Image
                        src="/success.svg"
                        alt="success"
                        width={18}
                        height={18}
                      />
                    )}
                  </Card.Text>
                  <Card.Text as="small" className="m-0 text-center">
                    Suggested {minEthBalance}
                    <br />
                    <br />
                  </Card.Text>
                  <Button
                    variant="link"
                    href="https://app.across.to/bridge"
                    target="_blank"
                    className="w-100 bg-secondary text-decoration-none rounded-4 py-4 text-light fw-semi-bold overflow-hidden"
                  >
                    <Card.Text className="m-0 text-truncate">
                      Bridge to {network?.name}
                    </Card.Text>
                  </Button>
                  <Button
                    variant="link"
                    onClick={(e) => {
                      if (!address) {
                        e.preventDefault();

                        if (openConnectModal) {
                          openConnectModal();
                        }
                      }
                    }}
                    href={`https://pay.coinbase.com/buy/select-asset?appId=36e18bf4-7c5c-416f-a0a1-7eab5d8453e7&addresses={"${address}":["${network?.onRampLabel ?? "base"}"]}&assets=["ETH"]&presetFiatAmount=25`}
                    target="_blank"
                    className="w-100 bg-primary text-decoration-none rounded-4 py-4 text-light fw-semi-bold"
                  >
                    Buy {ethBalance?.symbol ?? "ETH"}
                  </Button>
                </Stack>
                <Stack
                  direction="vertical"
                  gap={3}
                  className="align-items-center bg-white px-3 py-4 rounded-4"
                  style={{ width: isMobile ? "100%" : "50%" }}
                >
                  {!underlyingTokenBalance ? (
                    <Card.Text className="m-0 small">
                      {superTokenInfo.symbol}:
                    </Card.Text>
                  ) : (
                    <Card.Text className="m-0 small">
                      {underlyingTokenBalance?.symbol ?? "N/A"} +{" "}
                      {superTokenInfo.symbol}:
                    </Card.Text>
                  )}
                  <Card.Text
                    className={`d-flex align-items-center gap-2 m-0 fw-semi-bold text-truncate ${
                      hasSuggestedTokenBalance
                        ? ""
                        : (underlyingTokenBalance &&
                              underlyingTokenBalance.value +
                                superTokenBalance ===
                                BigInt(0)) ||
                            (!underlyingTokenBalance &&
                              superTokenBalance === BigInt(0))
                          ? "text-danger"
                          : "text-warning"
                    }`}
                  >
                    {formatNumber(
                      Number(
                        formatEther(
                          (underlyingTokenBalance?.value ?? BigInt(0)) +
                            superTokenBalance,
                        ),
                      ),
                    )}
                    {hasSuggestedTokenBalance && (
                      <Image
                        src="/success.svg"
                        alt="success"
                        width={18}
                        height={18}
                      />
                    )}
                  </Card.Text>
                  <Card.Text as="small" className="fs-sm m-0 text-center">
                    Suggested{" "}
                    {formatNumber(
                      Number(roundWeiAmount(suggestedTokenBalance, 6)),
                    )}
                    +
                    <br />
                    <span style={{ fontSize: "0.8rem" }}>
                      (3 months stream)
                    </span>
                  </Card.Text>
                  <Button
                    variant="link"
                    href={`https://jumper.exchange/?fromChain=${network?.id ?? ""}&fromToken=0x0000000000000000000000000000000000000000&toChain=${network?.id ?? ""}&toToken=${superTokenInfo.address}`}
                    target="_blank"
                    className="w-100 bg-primary text-decoration-none py-4 rounded-4 text-light fw-semi-bold"
                  >
                    Get {superTokenInfo.symbol}
                  </Button>
                </Stack>
              </Stack>
              <UsdcFunding
                chainId={network?.id}
                wrapper={superTokenInfo.address}
                underlying={props.underlyingTokenAddress}
                wrappedBalance={superTokenBalance}
                realtimeBalance={props.realtimeSuperTokenBalance}
                canSwapEth={props.canSwapEth}
                balance={underlyingTokenBalance?.value}
              />
            </>
          )}
          <Stack
            direction="horizontal"
            className="justify-content-between align-items-center mt-6"
          >
            <Button
              variant="transparent"
              className="fw-semi-bold text-info"
              onClick={() =>
                setStep(
                  !isSuperTokenPure &&
                    (wrapAmount ||
                      superTokenBalance <
                        BigInt(newFlowRate) *
                          BigInt(fromTimeUnitsToSeconds(1, TimeInterval.DAY)))
                    ? Step.WRAP
                    : !isFundingDistributionPool && !isEligible
                      ? Step.ELIGIBILITY
                      : Step.REVIEW,
                )
              }
            >
              Skip
            </Button>
            <Button
              className="w-50 py-4 rounded-4 fw-semi-bold text-light"
              disabled={!hasSufficientEthBalance || !hasSufficientTokenBalance}
              onClick={() =>
                setStep(
                  !isSuperTokenPure &&
                    (wrapAmount ||
                      superTokenBalance <
                        BigInt(newFlowRate) *
                          BigInt(fromTimeUnitsToSeconds(1, TimeInterval.DAY)))
                    ? Step.WRAP
                    : !isFundingDistributionPool && !isEligible
                      ? Step.ELIGIBILITY
                      : Step.REVIEW,
                )
              }
            >
              Continue
            </Button>
          </Stack>
        </>
      </Accordion.Collapse>
    </Card>
  );
}
