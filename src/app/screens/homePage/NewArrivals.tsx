import React from "react";
import { Box, Container, Stack } from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";

import { retrieveNewLaptops } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

/** REDUX SELECTOR **/

const newArrivalsRetriever = createSelector(
  retrieveNewLaptops,
  (newArrivals) => ({
    newArrivals,
  }),
);

/** NEW ARRIVALS **/

export default function NewArrivals() {
  const { newArrivals } = useSelector(newArrivalsRetriever);

  return (
    <section className="new-products-frame">
      <Container maxWidth="lg">
        <Stack className="products-main">
          {/* SECTION HEADER */}

          <Box className="products-header">
            <Box className="products-heading">
              <span className="products-eyebrow">LAPZONE</span>
              <h2>
                New <span>Arrivals</span>
              </h2>
            </Box>
          </Box>

          {/* PRODUCT GRID */}

          {newArrivals.length > 0 ? (
            <Box className="products-grid">
              {newArrivals.map((product: Product, index: number) => {
                const imagePath =
                  product.productImages?.length > 0
                    ? `${serverApi}/${product.productImages[0]}`
                    : "";

                const displaySize = product.productSize
                  ? `${String(product.productSize)
                      .replace(/\s*(inches|inch|")\s*/gi, "")
                      .trim()} inch display`
                  : null;

                return (
                  <Box className="product-card" key={product._id}>
                    {/* PRODUCT IMAGE */}

                    <Box className="product-visual">
                      {imagePath ? (
                        <img
                          src={imagePath}
                          alt={product.productName}
                          className="product-image"
                          loading={index < 4 ? "eager" : "lazy"}
                        />
                      ) : (
                        <Box className="product-image-placeholder">LAPZONE</Box>
                      )}
                    </Box>

                    {/* PRODUCT INFORMATION */}

                    <Box className="product-information">
                      {displaySize && (
                        <span className="product-size">{displaySize}</span>
                      )}

                      <h3 title={product.productName}>{product.productName}</h3>

                      {/* PRICE, CATEGORY AND VIEWS */}

                      <Box className="product-meta">
                        <strong className="product-price">
                          $
                          {Number(product.productPrice).toLocaleString("en-US")}
                        </strong>

                        <Box className="product-details">
                          <span className="product-category">LAPTOP</span>

                          <Box className="product-views">
                            <VisibilityOutlinedIcon />
                            <span>{product.productViews}</span>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          ) : (
            /* EMPTY STATE */

            <Box className="products-empty">
              <span>No new products available.</span>
            </Box>
          )}
        </Stack>
      </Container>
    </section>
  );
}
