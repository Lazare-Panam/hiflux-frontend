/** Date and reading time under a post title ("21.09.2026 · 6 min read"). */
import { Box } from "@mui/material";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import { BLUE } from "@/app/Common/ui";
import { readMinutes, ukDate, type Blog } from "../listing";

export default function PostMeta({ blog }: { blog: Blog }) {
  return (
    <Box sx={{ mt: 1.25, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2, fontSize: "0.9rem", color: "text.secondary" }}>
      <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.6, fontWeight: 700, color: "text.primary" }}>
        <CalendarTodayOutlinedIcon sx={{ fontSize: 16, color: BLUE }} />
        {ukDate(blog.date)}
      </Box>
      <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 0.6 }}>
        <ScheduleOutlinedIcon sx={{ fontSize: 16, color: BLUE }} />
        {readMinutes(blog)} min read
      </Box>
    </Box>
  );
}
