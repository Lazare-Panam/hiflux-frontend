"use client";

/**
 * The enquiry card on /contact: ContactPanel (blue, left) and the form
 * (right). This file holds the form's state and sending; the rules are in
 * enquiry.ts and each input is a FormField.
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
import axiosClient from "@/api/axiosClient";
import { CONTACT_ENDPOINT, EMAIL, EMPTY, MAX, describeError, validate, type Fields } from "./enquiry";
import ContactPanel from "./ContactPanel";
import EnquirySent from "./EnquirySent";
import FormField from "./FormField";

export default function ContactForm({ initialPart }: { initialPart?: string }) {
  // "Request quote" in the shop links here as /contact?part=XYZ: prefilled.
  const [fields, setFields] = useState<Fields>({ ...EMPTY, productOrPartNumber: (initialPart ?? "").slice(0, 150) });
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
    <Box
      component="section"
      aria-labelledby="enquiry-heading"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "380px 1fr" },
        bgcolor: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid rgba(15,40,70,0.08)",
        boxShadow: "0 2px 4px rgba(15,40,70,0.04), 0 24px 56px rgba(15,40,70,0.10)",
        position: "relative",
        "& .MuiTypography-root": { textTransform: "none" },
      }}
    >
      <ContactPanel />

      {/* Right: form */}
      <Box sx={{ p: { xs: 3, md: 5 } }}>
        <Typography id="enquiry-heading" component="h2" sx={{ fontSize: { xs: "1.45rem", md: "1.7rem" }, fontWeight: 800, color: "text.primary" }}>
          Send your enquiry
        </Typography>
        <Typography sx={{ color: "text.secondary", mt: 0.75, mb: 3.5, fontSize: "0.98rem" }}>
          Fill in your details and requirements. Fields marked <Box component="span" sx={{ color: "primary.main", fontWeight: 700 }}>*</Box> are required.
        </Typography>

        {status === "sent" ? (
          <EnquirySent onReset={() => setStatus("idle")} />
        ) : (
          <Box component="form" noValidate onSubmit={onSubmit}>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, columnGap: 2.5, rowGap: 2.25 }}>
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
                value={fields.message} onChange={set("message")} max={MAX.message} error={errors.message} wide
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
              <Alert severity="error" sx={{ mt: 2.5, borderRadius: "10px" }}>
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
                  textTransform: "none",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #0a84d6 0%, #0072BC 50%, #00539B 100%)",
                  boxShadow: "0 8px 20px rgba(0,114,188,0.28)",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  "&:hover": { transform: "translateY(-1px)", boxShadow: "0 12px 26px rgba(0,114,188,0.36)" },
                  "&.Mui-disabled": { color: "#fff", opacity: 0.8 },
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
