import React from "react";
import { Box, Container, Stack, Tabs } from "@mui/material";
import Typography from "@mui/material/Typography";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import "../../../css/help.css";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";

export default function HelpPage() {
  const [value, setValue] = React.useState("1");

  /** HANDLERS **/

  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className="help-page">
      <Container maxWidth="md">
        <Box className="help-header">
          <span>LAPZONE</span>
          <h1>
            Help <em>Center</em>
          </h1>
        </Box>

        <TabContext value={value}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="Help sections"
            centered
          >
            <Tab label="TERMS" value="1" />
            <Tab label="FAQ" value="2" />
            <Tab label="CONTACT" value="3" />
          </Tabs>

          <TabPanel value="1">
            <Box className="help-card">
              {terms.map((term, number) => (
                <p key={number}>{term}</p>
              ))}
            </Box>
          </TabPanel>

          <TabPanel value="2">
            <Stack spacing={1.5}>
              {/* FAQ Heading */}
              <Box sx={{ textAlign: "center", mb: 3 }}>
                <Typography variant="h3" fontWeight={700}>
                  Got Questions? We've Got Answers.
                </Typography>
              </Box>

              {/* FAQ Accordion */}
              {faq.map((item, number) => (
                <Accordion key={number} disableGutters>
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls={`faq-${number}-content`}
                    id={`faq-${number}-header`}
                  >
                    <Typography>{item.question}</Typography>
                  </AccordionSummary>

                  <AccordionDetails>
                    <Typography>{item.answer}</Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Stack>
          </TabPanel>

          <TabPanel value="3">
            <form action="#" method="POST" className="help-card">
              <h2>Contact us!</h2>
              <p>Fill out the form below to send a message.</p>

              <label htmlFor="memberNick">Your name</label>
              <input
                id="memberNick"
                type="text"
                name="memberNick"
                placeholder="Type your name here"
              />

              <label htmlFor="memberEmail">Your email</label>
              <input
                id="memberEmail"
                type="email"
                name="memberEmail"
                placeholder="Type your email here"
              />

              <label htmlFor="memberMsg">Message</label>
              <textarea
                id="memberMsg"
                name="memberMsg"
                placeholder="Your message"
              ></textarea>

              <Button type="submit" variant="contained">
                Send
              </Button>
            </form>
          </TabPanel>
        </TabContext>
      </Container>
    </div>
  );
}
