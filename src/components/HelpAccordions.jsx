// src/components/HelpAccordions.jsx
import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

/**
 * HelpAccordions
 * Shows FAQ/instructions on how to use the dashboard.
 */
export default function HelpAccordions() {
  return (
    <div>
      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Add / Edit / Delete table items</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="body2">
            Use the buttons in the Table page to add a new anime row, edit an existing row, or delete a row.
            Editing opens editable fields inline; adding produces a form at the top. Changes persist to localStorage.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Using Favorites</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="body2">
            Click the "Add Favorite" button on a card or in the table to mark an anime as favorite. Favorites show on the Home page cards,
            and the header avatar badge shows the current count.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
