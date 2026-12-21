import React, { useEffect, useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Divider from "../../components/divider";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import { useParams } from "react-router-dom"; // @ts-ignore
import { FreeMode, Navigation, Thumbs } from "swiper"; // @ts-ignore
import "swiper/css"; // @ts-ignore
import "swiper/css/free-mode"; // @ts-ignore
import "swiper/css/navigation"; // @ts-ignore
import "swiper/css/thumbs";

import { useSelector, useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setChosenProduct, setStore } from "./slice";
import { createSelector } from "reselect";
import { retrieChosenProduct, retrieveStore } from "./selector";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import { serverApi } from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setStore: (data: Member) => dispatch(setStore(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
});
const chosenProductRetriever = createSelector(
  retrieChosenProduct,
  (chosenProduct) => ({
    chosenProduct,
  }),
);

const storeRetriever = createSelector(retrieveStore, (store) => ({
  store,
}));

interface ChosenProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct(props: ChosenProductsProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setStore, setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { store } = useSelector(storeRetriever);
  // the small thumbnail slider that controls the big one
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

  useEffect(() => {
    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getStore()
      .then((data) => setStore(data))
      .catch((err) => console.log(err));
  }, []);

  if (!chosenProduct) return null;

  const hasManyImages = chosenProduct.productImages.length > 1;

  return (
    <div className={"chosen-product"}>
      <Box className={"title"}>
        Product <span>Detail</span>
      </Box>
      <Container className={"product-container"}>
        <Stack className={"chosen-product-slider"}>
          {/* BIG current image */}
          <Swiper
            rewind={true}
            spaceBetween={10}
            navigation={true}
            thumbs={{
              swiper:
                thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
            }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="swiper-area"
          >
            {chosenProduct?.productImages.map((ele: string, index: number) => {
              const imagePath = `${serverApi}/${ele}`;
              return (
                <SwiperSlide key={index}>
                  <img
                    className="slider-image"
                    src={imagePath}
                    alt={chosenProduct.productName}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* small thumbnails: click one and it becomes the current image */}
          {hasManyImages && (
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={12}
              slidesPerView={"auto"}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="thumbs-area"
            >
              {chosenProduct?.productImages.map(
                (ele: string, index: number) => {
                  const imagePath = `${serverApi}/${ele}`;
                  return (
                    <SwiperSlide key={index}>
                      <img
                        className="thumb-image"
                        src={imagePath}
                        alt={`${chosenProduct.productName} ${index + 1}`}
                      />
                    </SwiperSlide>
                  );
                },
              )}
            </Swiper>
          )}
        </Stack>
        <Stack className={"chosen-product-info"}>
          <Box className={"info-box"}>
            <Box className={"tag-row"}>
              {chosenProduct?.productCollection && (
                <span className={"tag"}>{chosenProduct.productCollection}</span>
              )}
              {chosenProduct?.productSize && (
                <span className={"tag"}>
                  {String(chosenProduct.productSize).replace(/\s*inch/i, "")}{" "}
                  inch display
                </span>
              )}
            </Box>
            <strong className={"product-name"}>
              {chosenProduct?.productName}
            </strong>
            <span className={"store-name"}>{store?.memberNick}</span>
            <span className={"store-name"}>{store?.memberPhone}</span>
            <Box className={"rating-box"}>
              <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
              <div className={"evaluation-box"}>
                <div className={"product-view"}>
                  <RemoveRedEyeIcon sx={{ mr: "10px" }} />
                  <span>{chosenProduct?.productViews}</span>
                </div>
              </div>
            </Box>
            <p className={"product-desc"}>
              {chosenProduct?.productDesc
                ? chosenProduct?.productDesc
                : "No Description"}
            </p>
            <Divider height="1" width="100%" bg="#24324f" />
            <div className={"product-price"}>
              <span>Price</span>
              <span>
                ${Number(chosenProduct.productPrice).toLocaleString("en-US")}
              </span>
            </div>
            <div className={"button-box"}>
              <Button
                variant="contained"
                onClick={(e) => {
                  onAdd({
                    _id: chosenProduct._id,
                    quantity: 1,
                    name: chosenProduct.productName,
                    price: chosenProduct.productPrice,
                    image: chosenProduct.productImages[0],
                  });
                  e.stopPropagation();
                }}
              >
                Add To Basket
              </Button>
            </div>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
