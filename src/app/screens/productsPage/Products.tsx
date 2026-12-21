import React, { ChangeEvent, useEffect, useState } from "react";
import { Box, Container, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useSelector, useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setProducts } from "./slice";
import { createSelector } from "reselect";
import { retrieveProducts } from "./selector";
import { Product, ProductInquiry } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import {
  SiApple,
  SiAcer,
  SiHp,
  SiAsus,
  SiLenovo,
  SiRazer,
} from "react-icons/si";
import LogoLoop from "../../../component/LogoLoop";

const brandLogos = [
  { node: <SiApple />, title: "MacBook", hoverColor: "#ffffff" },
  { node: <SiAcer />, title: "Acer", hoverColor: "#83b735" },
  { node: <SiHp />, title: "HP", hoverColor: "#0096d6" },
  { node: <SiAsus />, title: "ASUS", hoverColor: "#00a8e0" },
  { node: <SiLenovo />, title: "Lenovo", hoverColor: "#e2231a" },
  { node: <SiRazer />, title: "Razer", hoverColor: "#44d62c" },
];

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});
const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

const orders = [
  { label: "New", value: "createdAt" },
  { label: "Price", value: "productPrice" },
  { label: "Views", value: "productViews" },
];

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products({ onAdd }: ProductsProps) {
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever);
  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 12,
    order: "createdAt",
    productCollection: undefined, // ALL
    search: "",
  });
  const [searchText, setSearchText] = useState<string>("");
  const history = useHistory();

  useEffect(() => {
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, [productSearch]);

  useEffect(() => {
    if (searchText === "") {
      productSearch.search = "";
      setProductSearch({ ...productSearch });
    }
  }, [searchText]);

  /** Handlers **/
  const searchCollectionHandler = (collection?: ProductCollection) => {
    productSearch.page = 1;
    productSearch.productCollection = collection;
    setProductSearch({ ...productSearch });
  };

  const searchOrderHandler = (order: string) => {
    productSearch.page = 1;
    productSearch.order = order;
    setProductSearch({ ...productSearch });
  };

  const searchProductHandler = () => {
    productSearch.page = 1;
    productSearch.search = searchText;
    setProductSearch({ ...productSearch });
  };

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    productSearch.page = value;
    setProductSearch({ ...productSearch });
  };

  const openProductDetails = (id: string) => {
    history.push(`/products/${id}`);
  };

  return (
    <div className="products">
      <Container>
        <Box className="shop-header">
          <h1>
            Lap<span>Zone</span> Store
          </h1>
          <Box className="shop-search">
            <input
              type="search"
              placeholder="Search laptops"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") searchProductHandler();
              }}
            />
            <button onClick={searchProductHandler} aria-label="Search">
              <SearchIcon />
            </button>
          </Box>
        </Box>

        <Box className="shop-toolbar">
          <Box className="pill-group">
            {[undefined, ...Object.values(ProductCollection)].map((brand) => (
              <button
                key={brand ?? "ALL"}
                className={
                  productSearch.productCollection === brand ? "active" : ""
                }
                onClick={() => searchCollectionHandler(brand)}
              >
                {brand ?? "ALL"}
              </button>
            ))}
          </Box>
          <Box className="pill-group">
            {orders.map((order) => (
              <button
                key={order.value}
                className={productSearch.order === order.value ? "active" : ""}
                onClick={() => searchOrderHandler(order.value)}
              >
                {order.label}
              </button>
            ))}
          </Box>
        </Box>

        <Box className="shop-grid">
          {products.length !== 0 ? (
            products.map((product: Product) => (
              <Box
                key={product._id}
                className="shop-card"
                onClick={() => openProductDetails(product._id)}
              >
                <Box className="shop-image">
                  <img
                    src={`${serverApi}/${product.productImages[0]}`}
                    alt={product.productName}
                  />
                </Box>
                <span className="shop-size">
                  {String(product.productSize).replace(/\s*inch/i, "")} inch
                  display
                </span>
                <h3>{product.productName}</h3>
                <Box className="shop-meta">
                  <strong>
                    ${Number(product.productPrice).toLocaleString("en-US")}
                  </strong>
                  <span>
                    <VisibilityOutlinedIcon /> {product.productViews}
                  </span>
                </Box>
                <button
                  className="shop-add"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAdd({
                      _id: product._id,
                      quantity: 1,
                      name: product.productName,
                      price: product.productPrice,
                      image: product.productImages[0],
                    });
                  }}
                >
                  Add to cart
                </button>
              </Box>
            ))
          ) : (
            <Box className="no-data">Products are not available!</Box>
          )}
        </Box>

        <Stack className="pagination-section">
          <Pagination
            count={
              products.length !== 0
                ? productSearch.page + 1
                : productSearch.page
            }
            page={productSearch.page}
            renderItem={(item) => (
              <PaginationItem
                components={{
                  previous: ArrowBackIcon,
                  next: ArrowForwardIcon,
                }}
                {...item}
              />
            )}
            onChange={paginationHandler}
          />
        </Stack>

        <Box className="brands-section">
          <h2 className="shop-title">Explore Our Brands</h2>
          <p className="brands-description">
            Discover premium laptops from the world's leading technology brands.
          </p>
          <Box className="brands-loop">
            <LogoLoop
              logos={brandLogos}
              speed={65}
              direction="left"
              logoHeight={48}
              gap={90}
              hoverSpeed={0}
              scaleOnHover
              labels="below"
              ariaLabel="Laptop brands"
            />
          </Box>
        </Box>

        <h2 className="shop-title">Our Address</h2>

        <iframe
          title="Store location"
          src="https://maps.google.com/maps?q=41.2986417,69.246167&z=18&output=embed"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </Container>
    </div>
  );
}
