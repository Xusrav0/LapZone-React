import React from "react";
import { Box, Container, Stack } from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";

import { retrievePopularLaptops } from "./selector";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

/** REDUX SELECTOR **/

const popularLaptopsesRetriever = createSelector(
  retrievePopularLaptops,
  (popularLaptops) => ({
    popularLaptops,
  }),
);

/** POPULAR PRODUCTS **/

export default function PopularLaptops() {
  const { popularLaptops } = useSelector(popularLaptopsesRetriever);

  return (
    <section className="new-products-frame popular-products-frame">
      <Container maxWidth="lg">
        <Stack className="products-main">
          {/* SECTION HEADER */}

          <Box className="products-header">
            <Box className="products-heading">
              <span className="products-eyebrow">LAPZONE</span>
              <h2>
                Popular <span>Laptops</span>
              </h2>
            </Box>
          </Box>

          {/* PRODUCT GRID */}

          {popularLaptops.length > 0 ? (
            <Box className="products-grid">
              {popularLaptops.map((product: Product) => {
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
                          loading="lazy"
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

                      {product.productDesc && (
                        <p
                          className="product-desc"
                          title={product.productDesc}
                          style={{
                            display: "-webkit-box",
                            WebkitBoxOrient: "vertical",
                            WebkitLineClamp: 2,
                            overflow: "hidden",
                          }}
                        >
                          {product.productDesc}
                        </p>
                      )}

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
              <span>No popular products available.</span>
            </Box>
          )}
        </Stack>
      </Container>
    </section>
  );
}
