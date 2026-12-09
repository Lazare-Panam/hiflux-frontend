"use client";

/**
 * One labelled input of the enquiry form: label above, soft filled box,
 * optional leading icon, blue focus ring, error text (and a character
 * counter) below.
 */
import { Box, Typography, TextField, InputAdornment } from "@mui/material";
import { BLUE, RADIUS } from "@/app/Common/ui";

export default function FormField({
  label,
  required,
  hint,
  icon,
  error,
  max,
  wide,
  grow,
  multiline,
  counter,
  ...input
}: {
  label: string;
  required?: boolean;
  hint?: string;
  icon?: React.ReactNode;
  error?: string;
  max: number;
  wide?: boolean;
  /** Stretch to fill the space left in the form (the message box). */
  grow?: boolean;
  multiline?: boolean;
  counter?: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  const id = `enquiry-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <Box sx={{ gridColumn: wide ? { sm: "1 / -1" } : undefined, ...(grow && { display: "flex", flexDirection: "column" }) }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: 0.75 }}>
        <Box component="label" htmlFor={id} sx={{ fontSize: "0.86rem", fontWeight: 700, color: "text.primary" }}>
          {label}
          {required && <Box component="span" aria-hidden sx={{ color: "primary.main", ml: 0.4 }}>*</Box>}
        </Box>
        {hint && <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>{hint}</Typography>}
      </Box>
      <TextField
        id={id}
        fullWidth
        required={required}
        multiline={multiline}
        minRows={multiline ? 5 : undefined}
        error={!!error}
        {...input}
        slotProps={{
          htmlInput: { maxLength: max, "aria-required": required || undefined },
          input: icon
            ? { startAdornment: <InputAdornment position="start" sx={{ color: error ? "error.main" : BLUE }}>{icon}</InputAdornment> }
            : undefined,
        }}
        sx={{
          ...(grow && { flex: 1 }),
          "& .MuiOutlinedInput-root": {
            ...(grow && { height: "100%", alignItems: "flex-start" }),
            borderRadius: RADIUS,
            bgcolor: "#F7FAFD",
            transition: "background-color 0.15s ease, box-shadow 0.15s ease",
            "& fieldset": { borderColor: "rgba(0,114,188,0.18)" },
            "&:hover fieldset": { borderColor: "rgba(0,114,188,0.35)" },
            "&.Mui-focused": { bgcolor: "#fff", boxShadow: "0 0 0 4px rgba(0,114,188,0.12)" },
            "&.Mui-focused fieldset": { borderColor: "primary.main", borderWidth: "1.5px" },
            "&.Mui-error": { bgcolor: "#fff7f7" },
            "&.Mui-error fieldset": { borderColor: "error.main" },
          },
          "& .MuiInputBase-input::placeholder": { color: "#94a3b8", opacity: 1 },
          "& .MuiInputAdornment-root svg": { fontSize: 20 },
        }}
      />
      {(error || counter) && (
        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 0.6, gap: 2 }}>
          <Typography role={error ? "alert" : undefined} sx={{ fontSize: "0.78rem", color: "error.main" }}>{error}</Typography>
          {counter && <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", flexShrink: 0 }}>{counter}</Typography>}
        </Box>
      )}
    </Box>
  );
}
