import * as React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import type { BillingCardProps } from "./BillingCard.types";

function formatPrice(value: number, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
  }).format(value);
}

export const BillingCard: React.FC<BillingCardProps> = ({
  planName,
  price,
  currency = "USD",
  period = "month",
  features,
  recommended = false,
  buttonLabel = "Select Plan",
  onSelect,
  className,
  dataTestId,
}) => {
  const titleId = React.useId();
  const descId = React.useId();
  const priceId = React.useId();

  const priceText = `${formatPrice(price, currency)} / ${period === "month" ? "mo" : "yr"}`;

  return (
    <Card
      component="section"
      role="group"
      aria-labelledby={titleId}
      aria-describedby={descId}
      className={className}
      data-testid={dataTestId}
      sx={{
        width: "100%",
        maxWidth: { xs: "100%", sm: 420 },
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "divider",
        boxShadow: { xs: "none", sm: "0 6px 24px rgba(15, 23, 42, 0.06)" },
        transition: "transform 150ms ease, box-shadow 150ms ease",
        "&:hover": {
          transform: { sm: "translateY(-2px)" },
          boxShadow: { sm: "0 10px 30px rgba(15, 23, 42, 0.10)" },
        },
        outline: "none",
        "&:focus-within": {
          boxShadow: { sm: "0 0 0 3px rgba(91,141,239,0.35)" },
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography id={titleId} variant="h6" component="h3">
            {planName}
          </Typography>
          {recommended && (
            <Chip
              label="Recommended"
              color="secondary"
              size="small"
              sx={{ fontWeight: 700, letterSpacing: 0.3 }}
              aria-label="Recommended plan"
            />
          )}
        </Box>

        <Box sx={{ mt: 2, mb: 2 }}>
          <Typography
            id={priceId}
            variant="h4"
            component="p"
            aria-live="polite"
            aria-label={`Price ${priceText}`}
          >
            {priceText}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Billed {period === "month" ? "monthly" : "yearly"}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box id={descId}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            What’s included
          </Typography>
          <List
            component="ul"
            aria-label={`${planName} features`}
            dense
            sx={{
              p: 0,
              display: "grid",
              rowGap: 1,
              gridTemplateColumns: { xs: "1fr", sm: "1fr" },
              listStyle: "none",
            }}
          >
            {features.map((f, i) => (
              <ListItem key={i} sx={{ p: 0, alignItems: "flex-start" }}>
                <ListItemIcon sx={{ minWidth: 28, mt: "2px" }}>
                  <CheckCircleOutlineIcon fontSize="small" aria-hidden />
                </ListItemIcon>
                <ListItemText
                  primaryTypographyProps={{ variant: "body2" }}
                  primary={f}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 3, pt: 0 }}>
        <Button
          variant="contained"
          fullWidth
          aria-labelledby={`${titleId} ${priceId}`}
          aria-label={`${buttonLabel}: ${planName}`}
          onClick={() => onSelect(planName)}
          sx={{
            py: 1.25,
            fontWeight: 700,
            fontSize: { xs: "0.95rem", sm: "1rem" },
          }}
        >
          {buttonLabel}
        </Button>
      </CardActions>
    </Card>
  );
};

export default BillingCard;
