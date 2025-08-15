export type BillingPeriod = "monthly" | "yearly";

export interface BillingCardProps {
  planName: string;
  price: number;
  currency?: string;
  period?: BillingPeriod;
  features: string[];
  recommended?: boolean;
  buttonLabel?: string;
  onSelect: (planName: string) => void;
  className?: string;
  dataTestId?: string;
}
