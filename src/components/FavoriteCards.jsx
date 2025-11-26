// src/components/FavoritesCards.jsx
import React from "react";
import { Grid, Card, CardContent, CardActions, CardMedia, Typography, Button } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

/**
 * FavoritesCards
 * Shows favorite anime in Card format with image, title, synopsis and favorite toggle.
 *
 * props:
 *  - items: array of anime objects
 *  - onToggleFavorite: fn(id)
 */
export default function FavoriteCards({ items = [], onToggleFavorite = () => {} }) {
  return (
    <Grid container spacing={2}>
      {items.map((anime) => (
        <Grid item xs={12} sm={6} md={4} key={anime.id}>
          <Card>
            <CardMedia
              component="img"
              height="140"
              // placeholder image using public domain style; replace with real image URLs if desired
              image={`/images/${anime.image}`}

              alt={anime.title}
            />
            <CardContent>
              <Typography variant="h6">{anime.title} ({anime.year})</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {anime.synopsis}
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                startIcon={anime.favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                onClick={() => onToggleFavorite(anime.id)}
              >
                {anime.favorite ? "Unfavorite" : "Add Favorite"}
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
