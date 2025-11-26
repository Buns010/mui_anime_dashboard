// src/components/Header.jsx
import React from "react";
import { Box, Avatar, Typography, Badge } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

/**
 * Header component shows the user's name and avatar.
 * The Avatar includes a Badge showing how many favorite items exist.
 *
 * props:
 *  - name: string
 *  - favoriteCount: number
 */
export default function Header({ name = "Your Name", favoriteCount = 0 }) {
  return (
    <Box display="flex" alignItems="center" gap={2} mb={3}>
      <Badge badgeContent={favoriteCount} color="secondary">
        <Avatar sx={{ width: 64, height: 64 }}>{name.charAt(0)}</Avatar>
      </Badge>
      <Box>
        <Typography variant="h5">{name}</Typography>
        <Typography variant="body2" color="text.secondary">
          Hanna Llouise C. Perdido
        </Typography>
      </Box>
    </Box>
  );
}
