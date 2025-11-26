// src/components/AnimeListTable.jsx
import React, { useState, useMemo } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TableSortLabel, TablePagination, IconButton, TextField,
  Box, Button, Fade
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

/**
 * AnimeListTable
 * Props:
 *  - rows: array of anime objects
 *  - onChange: fn(newRows)
 *  - onAddFavorite: fn(row)
 */
export default function AnimeListTable({
  rows = [],
  onChange = () => {},
  onAddFavorite = () => {}
}) {
  const [orderBy, setOrderBy] = useState("title");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(0);
  const rowsPerPage = 5;

  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [showAdd, setShowAdd] = useState(false);

  const [newRow, setNewRow] = useState({
    title: "",
    year: "",
    synopsis: "",
    image: ""
  });

  // Auto-image assignment based on keywords
  const imageMap = {
    "black clover": "bc.jpg",
    "spy x family": "sxf.jpg",
    "hunter x hunter": "hxh.jpg",
    "attack on titan": "aot.jpg",
  };

  const getAutoImage = (title) => {
    const key = title.toLowerCase();
    return imageMap[key] || "default.jpg";
  };

  // Sorting
  const sorted = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const A = (a[orderBy] || "").toString().toLowerCase();
      const B = (b[orderBy] || "").toString().toLowerCase();
      if (A < B) return order === "asc" ? -1 : 1;
      if (A > B) return order === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [rows, orderBy, order]);

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  // Pagination
  const paged = sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const handleChangePage = (_, newPage) => setPage(newPage);

  // Edit handlers
  const startEdit = (r) => {
    setEditingId(r.id);
    setEditValues({ title: r.title, year: r.year, synopsis: r.synopsis });
  };

  const saveEdit = (id) => {
    const updated = rows.map((r) =>
      r.id === id ? { ...r, ...editValues } : r
    );
    onChange(updated);
    setEditingId(null);
  };

  const deleteRow = (id) => {
    const updated = rows.filter((r) => r.id !== id);
    onChange(updated);
  };

  const toggleFavorite = (row) => {
    const updated = rows.map((r) =>
      r.id === row.id ? { ...r, favorite: !r.favorite } : r
    );
    onChange(updated);

    // notify parent so it updates Favorites & Sidebar
    onAddFavorite(row);
  };

  // Adding a new anime
  const addRow = () => {
    const maxId = rows.reduce((m, r) => Math.max(m, r.id), 0);
    const image = newRow.image || getAutoImage(newRow.title);

    const r = {
      id: maxId + 1,
      title: newRow.title || "Untitled",
      year: parseInt(newRow.year || "0", 10),
      synopsis: newRow.synopsis || "",
      image,
      favorite: false,
    };

    onChange([r, ...rows]);
    setNewRow({ title: "", year: "", synopsis: "", image: "" });
    setShowAdd(false);
  };

  return (
    <Paper sx={{ p: 2 }} elevation={4}>
      {/* Add Anime Button */}
      <Box display="flex" gap={2} alignItems="center">
        <Button
          onClick={() => setShowAdd(!showAdd)}
          variant="contained"
          sx={{ mb: 1 }}
        >
          Add Anime
        </Button>

        <Fade in={showAdd}>
          <Box display="flex" gap={1} alignItems="center">
            <TextField
              size="small"
              label="Title"
              value={newRow.title}
              onChange={(e) => setNewRow({ ...newRow, title: e.target.value })}
            />
            <TextField
              size="small"
              label="Year"
              value={newRow.year}
              onChange={(e) => setNewRow({ ...newRow, year: e.target.value })}
            />
            <TextField
              size="small"
              label="Synopsis"
              value={newRow.synopsis}
              onChange={(e) =>
                setNewRow({ ...newRow, synopsis: e.target.value })
              }
            />
            <TextField
              size="small"
              label="Image filename"
              placeholder="aot.jpg"
              value={newRow.image}
              onChange={(e) =>
                setNewRow({ ...newRow, image: e.target.value })
              }
            />

            <Button variant="contained" onClick={addRow}>
              Save
            </Button>
          </Box>
        </Fade>
      </Box>

      {/* TABLE */}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={orderBy === "title"}
                  direction={order}
                  onClick={() => handleSort("title")}
                >
                  Title
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={orderBy === "year"}
                  direction={order}
                  onClick={() => handleSort("year")}
                >
                  Year
                </TableSortLabel>
              </TableCell>
              <TableCell>Synopsis</TableCell>
              <TableCell>Fav</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paged.map((row) => (
              <Fade in={true} key={row.id}>
                <TableRow>
                  <TableCell>
                    {editingId === row.id ? (
                      <TextField
                        value={editValues.title}
                        onChange={(e) =>
                          setEditValues({
                            ...editValues,
                            title: e.target.value,
                          })
                        }
                      />
                    ) : (
                      row.title
                    )}
                  </TableCell>

                  <TableCell>
                    {editingId === row.id ? (
                      <TextField
                        value={editValues.year}
                        onChange={(e) =>
                          setEditValues({
                            ...editValues,
                            year: e.target.value,
                          })
                        }
                      />
                    ) : (
                      row.year
                    )}
                  </TableCell>

                  <TableCell sx={{ maxWidth: 400 }}>
                    {editingId === row.id ? (
                      <TextField
                        fullWidth
                        value={editValues.synopsis}
                        onChange={(e) =>
                          setEditValues({
                            ...editValues,
                            synopsis: e.target.value,
                          })
                        }
                      />
                    ) : (
                      row.synopsis
                    )}
                  </TableCell>

                  <TableCell>
                    <IconButton onClick={() => toggleFavorite(row)}>
                      {row.favorite ? (
                        <FavoriteIcon color="error" />
                      ) : (
                        <FavoriteBorderIcon />
                      )}
                    </IconButton>
                  </TableCell>

                  <TableCell>
                    {editingId === row.id ? (
                      <>
                        <Button
                          variant="contained"
                          size="small"
                          onClick={() => saveEdit(row.id)}
                        >
                          Save
                        </Button>
                        <Button size="small" onClick={() => setEditingId(null)}>
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <IconButton onClick={() => startEdit(row)}>
                          <EditIcon />
                        </IconButton>

                        <IconButton onClick={() => deleteRow(row.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              </Fade>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={sorted.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        rowsPerPageOptions={[rowsPerPage]}
      />
    </Paper>
  );
}
