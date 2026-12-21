import React from "react";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import moment from "moment";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveProcessOrders } from "./selector";
import { Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { useGlobals } from "../../hooks/useGlobals";
import { T } from "../../../lib/types/common";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { sweetErrorHandling } from "../../components/sweetAlert";
import { formatPrice } from "./formatPrice";

/** REDUX SLICE & SELECTOR **/

const processOrdersRetriever = createSelector(
  retrieveProcessOrders,
  (processOrders) => ({ processOrders }),
);

interface ProcessOrdersProps {
  setValue: (input: string) => void;
}

export default function ProcessOrders(props: ProcessOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { processOrders } = useSelector(processOrdersRetriever);

  /** HANDLERS **/
  const finishOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const orderId = e.currentTarget.value;
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.FINISH,
      };

      const confirmation = window.confirm("Did your order arrive?");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("3");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"2"} sx={{ px: 0, pt: 3 }}>
      <Stack>
        {processOrders?.map((order: Order) => {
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
                {/* NOTE: this shows the current time, not the order date.
                    Swap in the order's own date field if your Order type has one. */}
                <p className={"order-date"}>
                  {moment().format("YY-MM-DD HH:mm")}
                </p>
                <Button
                  value={order._id}
                  variant="contained"
                  className={"verify-button"}
                  onClick={finishOrderHandler}
                >
                  Confirm delivery
                </Button>
              </Box>
            </Box>
          );
        })}

        {(!processOrders || processOrders.length === 0) && (
          <Box className={"order-empty"}>
            <img src={"/icons/noimage-list.svg"} alt="" />
            <p>No orders in progress.</p>
          </Box>
        )}
      </Stack>
    </TabPanel>
  );
}
