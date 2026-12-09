"use client";

/**
 * The enquiry form card on /contact (the section heading and the contact
 * details panel are in page.tsx). This file holds the form's state and
 * sending; the rules are in enquiry.ts and each input is a FormField.
 */
import { useState } from "react";
import { Box, Typography, Button, Alert, CircularProgress } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import axiosClient from "@/api/axiosClient";
import { CONTACT_ENDPOINT, EMAIL, EMPTY, MAX, describeError, validate, type Fields } from "./enquiry";
import { BLUE, BLUE_DARK, LINE, PANEL_BLUE, RADIUS } from "@/app/Common/ui";
import { FRAME_SX } from "./frame";
import EnquirySent from "./EnquirySent";
import FormField from "./FormField";

export default function ContactForm({ initialPart, initialMessage }: { initialPart?: string; initialMessage?: string }) {
  // "Request a quote" buttons link here as /contact?part=XYZ (the shop) or
  // /contact?part=XYZ&spec=... (series configurator): both prefilled.
  const [fields, setFields] = useState<Fields>({
    ...EMPTY,
    productOrPartNumber: (initialPart ?? "").slice(0, MAX.productOrPartNumber),
    message: (initialMessage ?? "").slice(0, MAX.message),
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  // Honeypot: real visitors never see or fill this; bots usually do.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [failure, setFailure] = useState("");

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      await axiosClient.post(CONTACT_ENDPOINT, {
        name: fields.name.trim(),
        email: fields.email.trim(),
        company: fields.company.trim(),
        country: fields.country.trim(),
        productOrPartNumber: fields.productOrPartNumber.trim(),
        message: fields.message.trim(),
        // Honeypot: the API accepts and silently discards anything that fills this in.
        website,
      });
      setStatus("sent");
      setFields(EMPTY);
    } catch (err) {
      setFailure(describeError(err, setErrors));
      setStatus("failed");
    }
  };

  const sending = status === "sending";

  return (
    // Fills the height of the right-hand column: the message box grows so both sides end level.
    <Box sx={{ ...FRAME_SX, p: 0, position: "relative", height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Light blue header strip */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, px: { xs: 3, md: 4 }, py: 2.5, bgcolor: PANEL_BLUE, borderBottom: `1px solid ${LINE}` }}>
        <Box sx={{ width: 44, height: 44, flexShrink: 0, borderRadius: RADIUS, bgcolor: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <RequestQuoteOutlinedIcon />
        </Box>
        <Box>
          <Typography component="h3" sx={{ fontWeight: 700, fontSize: "1.2rem", color: "text.primary", lineHeight: 1.25 }}>
            Request A Quote
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
            Fill in your details and requirements. Fields marked <Box component="span" sx={{ color: "primary.main", fontWeight: 700 }}>*</Box> are required.
          </Typography>
        </Box>
      </Box>
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", p: { xs: 3, md: 4 } }}>

        {status === "sent" ? (
          <EnquirySent onReset={() => setStatus("idle")} />
        ) : (
          <Box component="form" noValidate onSubmit={onSubmit} sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <Box sx={{ flex: 1, display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gridTemplateRows: { sm: "auto auto auto 1fr" }, columnGap: 2.5, rowGap: 2.25 }}>
              <FormField label="Name" required icon={<PersonOutlineIcon />} placeholder="Jane Smith" autoComplete="name"
                value={fields.name} onChange={set("name")} max={MAX.name} error={errors.name} />
              <FormField label="Email" required icon={<EmailOutlinedIcon />} placeholder="jane@company.com" type="email" autoComplete="email"
                value={fields.email} onChange={set("email")} max={MAX.email} error={errors.email} />
              <FormField label="Company" icon={<BusinessOutlinedIcon />} placeholder="Company name" autoComplete="organization"
                value={fields.company} onChange={set("company")} max={MAX.company} />
              <FormField label="Country" icon={<PublicOutlinedIcon />} placeholder="United Kingdom" autoComplete="country-name"
                value={fields.country} onChange={set("country")} max={MAX.country} />
              <FormField label="Product or part number" hint="Optional" icon={<Inventory2OutlinedIcon />} placeholder="e.g. NV60VS06-T"
                value={fields.productOrPartNumber} onChange={set("productOrPartNumber")} max={MAX.productOrPartNumber} wide />
              <FormField label="Message" required multiline placeholder="Pressure, tube size, media, quantity and anything else that helps us quote."
                value={fields.message} onChange={set("message")} max={MAX.message} error={errors.message} wide grow
                counter={`${fields.message.length} / ${MAX.message}`} />
            </Box>

            {/* Honeypot, hidden from people and screen readers */}
            <Box aria-hidden sx={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </label>
            </Box>

            {status === "failed" && (
              <Alert severity="error" sx={{ mt: 2.5, borderRadius: RADIUS }}>
                Your enquiry couldn&apos;t be sent. {failure}
                {!failure.includes(EMAIL) && (
                  <>
                    {" "}Please try again, or email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </>
                )}
              </Alert>
            )}

            <Box sx={{ mt: 3.5, display: "flex", alignItems: { sm: "center" }, flexDirection: { xs: "column-reverse", sm: "row" }, gap: 2, justifyContent: "space-between" }}>
              <Typography sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "text.secondary", fontSize: "0.82rem" }}>
                <LockOutlinedIcon sx={{ fontSize: 16 }} /> We only use your details to reply to this enquiry.
              </Typography>
              <Button
                type="submit"
                variant="contained"
                disableElevation
                disabled={sending}
                endIcon={sending ? <CircularProgress size={18} color="inherit" /> : <ArrowForwardIcon />}
                sx={{
                  minWidth: 220,
                  py: 1.5,
                  px: 3.5,
                  fontSize: "1rem",
                  fontWeight: 700,
                  borderRadius: RADIUS,
                  bgcolor: BLUE,
                  transition: "background-color 0.2s ease",
                  "&:hover": { bgcolor: BLUE_DARK },
                  "&.Mui-disabled": { color: "#fff", bgcolor: BLUE, opacity: 0.8 },
                }}
              >
                {sending ? "Sending…" : "Submit Enquiry"}
              </Button>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
