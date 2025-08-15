import * as React from "react";
import { Container, Snackbar, Alert, Grid } from "@mui/material";
import BillingCard from "../components/BillingCart/BillingCart";

export default function Demo() {
  const [toast, setToast] = React.useState<string | null>(null);

  type Plan = {
    planName: string;
    price: number;
    features: string[];
    recommended?: boolean;
    period?: "monthly" | "yearly";
  };

  const plans: Plan[] = [
    {
      planName: "Starter",
      price: 12,
      features: [
        "1 project",
        "Community support",
        "Basic analytics",
        "Email notifications",
        "Dark mode access",
      ],
    },
    {
      planName: "Pro",
      price: 39,
      features: [
        "Unlimited projects",
        "Priority support",
        "Advanced analytics & insights",
        "Team collaboration",
        "Integrations with GitHub, Slack, and Zapier",
      ],
    },
    {
      planName: "Enterprise",
      price: 129,
      features: [
        "SSO/SAML",
        "Dedicated account manager",
        "Custom SLA & uptime guarantee",
        "Onboarding & training",
        "Advanced security & compliance",
        "API access & webhooks",
      ],
      period: "yearly",
    },
  ];

  return (
    <Container sx={{ py: 6 }}>
      <Grid
        container
        spacing={3}
        justifyContent="center"
        alignItems="center"
        component="div"
      >
        {plans.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.planName}>
            <BillingCard
              planName={p.planName}
              price={p.price}
              features={p.features}
              recommended={p.recommended}
              period={p.period}
              onSelect={(name) => setToast(`Selected: ${name}`)}
            />
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={2000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled">
          {toast}
        </Alert>
      </Snackbar>
    </Container>
  );
}
