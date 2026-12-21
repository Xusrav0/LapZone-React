import React from "react";
import { Box, Container, Stack } from "@mui/material";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { serverApi } from "../../../lib/config";

/** REDUX SLICE & SELECTOR **/

const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <section className="new-products-frame active-users-frame">
      <Container maxWidth="lg">
        <Stack className="products-main">
          <Box className="products-header">
            <Box className="products-heading">
              <h2>
                Loyal <span>Clients</span>
              </h2>
            </Box>
          </Box>

          {topUsers.length > 0 ? (
            <Box className="users-row">
              {topUsers.map((member) => (
                <Box className="user-item" key={member._id}>
                  <Box className="user-ring">
                    {member.memberImage ? (
                      <img
                        src={`${serverApi}/${member.memberImage}`}
                        alt={member.memberNick}
                        className="user-image"
                        loading="lazy"
                      />
                    ) : (
                      <Box className="user-image user-initial">
                        {member.memberNick.charAt(0).toUpperCase()}
                      </Box>
                    )}
                  </Box>

                  <h3 className="user-name">{member.memberNick}</h3>
                </Box>
              ))}
            </Box>
          ) : (
            <Box className="products-empty">
              <span>No active users.</span>
            </Box>
          )}
        </Stack>
      </Container>
    </section>
  );
}
