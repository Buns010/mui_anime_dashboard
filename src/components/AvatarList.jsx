// src/components/AvatarList.jsx
import React from "react";
import {
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Fade,
} from "@mui/material";

/**
 * AvatarList
 * Shows avatars with images if available, else fallback initials.
 *
 * props:
 *  - items: array of { id, name, description, image }
 */
export default function AvatarList({ items = [] }) {
  // Ensure items is always an array
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <List sx={{ width: "100%", padding: 1 }}>
      {safeItems.map((it, i) => {
        const name = it?.name || "Unknown";
        const description = it?.description || "";
        const image = it?.image
          ? `/images/${it.image}` // auto load from /public/images
          : null;

        return (
          <Fade in timeout={500 + i * 150} key={it.id || i}>
            <ListItem
              sx={{
                mb: 1,
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.08)",
                transition: "0.3s",
                ":hover": { bgcolor: "rgba(255,255,255,0.18)" },
                boxShadow: 1,
              }}
            >
              <ListItemAvatar>
                <Avatar
                  src={image || undefined}
                  alt={name}
                  sx={{ width: 50, height: 50, fontWeight: "bold" }}
                >
                  {name.charAt(0).toUpperCase()}
                </Avatar>
              </ListItemAvatar>

              <ListItemText
                primary={name}
                secondary={description}
                primaryTypographyProps={{
                  fontSize: "1.05rem",
                  fontWeight: 600,
                }}
                secondaryTypographyProps={{
                  fontSize: "0.9rem",
                  opacity: 0.7,
                }}
              />
            </ListItem>
          </Fade>
        );
      })}
    </List>
  );
}
