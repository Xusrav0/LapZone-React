import React from "react";
import { Box, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedOrders } from "./selector";
import { serverApi } from "../../../lib/config";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { formatPrice } from "./formatPrice";

/** REDUX SLICE & SELECTOR **/

const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders }),
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  return (
    <TabPanel value={"3"} sx={{ px: 0, pt: 3 }}>
      <Stack>
        {finishedOrders?.map((order: Order) => {
          return (
            <Box key={order._id} className={"order-main-box"}>
              <Box className={"order-box-scroll"}>
                {order?.orderItems?.map((item: OrderItem) => {
                  const product: Product | undefined = order.productData.find(
                    (ele: Product) => item.productId === ele._id,
                  );
                  if (!product) return null;
                  const imagePath = `${serverApi}/${product.productImages[0]}`;
                  return (
                    <Box key={item._id} className={"order-item"}>
                      <img
                        src={imagePath}
                        className={"order-product-img"}
                        alt={product.productName}
                      />
                      <p className={"product-title"}>{product.productName}</p>
                      <Box className={"price-box"}>
                        <p>{formatPrice(item.itemPrice)}</p>
                        <img src={"/icons/close.svg"} alt="×" />
                        <p>{item.itemQuantity}</p>
                        <img src={"/icons/pause.svg"} alt="=" />
                        <p className={"line-total"}>
                          {formatPrice(item.itemQuantity * item.itemPrice)}
                        </p>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              <Box className={"total-price-box"}>
                <Box className={"box-total"}>
                  <p>Subtotal</p>
                  <p>{formatPrice(order.orderTotal - order.orderDelivery)}</p>
                  <img src={"/icons/plus.svg"} alt="+" />
                  <p>Delivery</p>
                  <p>{formatPrice(order.orderDelivery)}</p>
                  <img src={"/icons/pause.svg"} alt="=" />
                  <p>Total</p>
                  <p className={"grand-total"}>
                    {formatPrice(order.orderTotal)}
                  </p>
                </Box>
              </Box>
            </Box>
          );
        })}

        {(!finishedOrders || finishedOrders.length === 0) && (
          <Box className={"order-empty"}>
            <img src={"/icons/noimage-list.svg"} alt="" />
            <p>No delivered orders yet.</p>
          </Box>
        )}
      </Stack>
    </TabPanel>
  );
}
