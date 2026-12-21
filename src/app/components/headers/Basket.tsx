import React from "react";
import {
  Box,
  Button,
  Stack,
  IconButton,
  Badge,
  Menu,
  Divider,
} from "@mui/material";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LaptopIcon from "@mui/icons-material/Laptop";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";

import "../../../css/basket.css";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

// $2,500 / $2,499.99 : same price format as the orders and product pages
const money = (amount: number) =>
  `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;

  const { authMember, setOrderBuilder } = useGlobals();
  const history = useHistory();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const itemsPrice = cartItems.reduce(
    (total: number, item: CartItem) => total + item.quantity * item.price,
    0,
  );

  const shippingCost = itemsPrice === 0 || itemsPrice >= 100 ? 0 : 5;

  const totalPrice = itemsPrice + shippingCost;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const continueShoppingHandler = () => {
    handleClose();
    history.push("/products");
  };

  const proceedOrderHandler = async () => {
    try {
      handleClose();

      if (!authMember) {
        throw new Error(Messages.error2);
      }

      const order = new OrderService();

      await order.createOrder(cartItems);

      onDeleteAll();

      setOrderBuilder(new Date());

      history.push("/orders");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className="lz-basket">
      {/* CART TRIGGER */}
      <IconButton
        className="lz-cart-trigger"
        onClick={handleClick}
        aria-label="Shopping cart"
        aria-controls={open ? "lz-cart-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        <Badge
          badgeContent={cartItems.length}
          color="primary"
          className="lz-cart-badge"
        >
          <LaptopIcon sx={{ color: "#fff" }} />
        </Badge>
      </IconButton>

      {/* CART DROPDOWN */}
      <Menu
        anchorEl={anchorEl}
        id="lz-cart-menu"
        open={open}
        onClose={handleClose}
        transformOrigin={{
          horizontal: "right",
          vertical: "top",
        }}
        anchorOrigin={{
          horizontal: "right",
          vertical: "bottom",
        }}
        slotProps={{
          paper: {
            className: "lz-cart-paper",
            elevation: 0,
            sx: {
              overflow: "visible",
              mt: 2,
              "& .MuiMenu-list": {
                padding: 0,
              },
              "&:before": {
                content: '""',
                position: "absolute",
                top: -7,
                right: 18,
                width: 14,
                height: 14,
                background: "#0b1121",
                transform: "rotate(45deg)",
                borderLeft: "1px solid #24324f",
                borderTop: "1px solid #24324f",
              },
            },
          },
        }}
      >
        <Stack className="lz-cart-container">
          {/* HEADER */}
          <Box className="lz-cart-header">
            <Box>
              <h3>Shopping Cart</h3>
              <span>
                {cartItems.length} {cartItems.length === 1 ? "item" : "items"}{" "}
                in your cart
              </span>
            </Box>

            <IconButton
              className="lz-cart-close"
              onClick={handleClose}
              aria-label="Close cart"
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* CLEAR CART */}
          {cartItems.length > 0 && (
            <Box className="lz-cart-clear">
              <span>Your selected products</span>

              <Button onClick={onDeleteAll} startIcon={<DeleteOutlineIcon />}>
                Clear all
              </Button>
            </Box>
          )}

          {/* PRODUCTS */}
          <Box className="lz-cart-products">
            {cartItems.length === 0 ? (
              <Box className="lz-cart-empty">
                <ShoppingCartOutlinedIcon />
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet.</p>
                <Button onClick={continueShoppingHandler}>
                  Continue Shopping
                </Button>
              </Box>
            ) : (
              cartItems.map((item: CartItem) => {
                const imagePath = `${serverApi}/${item.image}`;

                return (
                  <Box className="lz-cart-item" key={item._id}>
                    <Box className="lz-item-image">
                      <img src={imagePath} alt={item.name} loading="lazy" />
                    </Box>

                    <Box className="lz-item-details">
                      <h4>{item.name}</h4>

                      <span className="lz-item-price">{money(item.price)}</span>

                      <Box className="lz-quantity-control">
                        <IconButton
                          onClick={() => onRemove(item)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <RemoveIcon />
                        </IconButton>

                        <span>{item.quantity}</span>

                        <IconButton
                          onClick={() => onAdd(item)}
                          aria-label="Increase quantity"
                        >
                          <AddIcon />
                        </IconButton>
                      </Box>
                    </Box>

                    <Box className="lz-item-actions">
                      <IconButton
                        className="lz-remove-item"
                        onClick={() => onDelete(item)}
                        aria-label="Remove product"
                      >
                        <CloseIcon />
                      </IconButton>

                      <span className="lz-item-total">
                        {money(item.price * item.quantity)}
                      </span>
                    </Box>
                  </Box>
                );
              })
            )}
          </Box>

          {/* FOOTER */}
          {cartItems.length > 0 && (
            <Box className="lz-cart-footer">
              <Box className="lz-price-row">
                <span>Subtotal</span>
                <span>{money(itemsPrice)}</span>
              </Box>

              <Box className="lz-price-row">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? "FREE" : money(shippingCost)}</span>
              </Box>

              <Divider className="lz-cart-divider" />

              <Box className="lz-total-row">
                <span>Total</span>
                <strong>{money(totalPrice)}</strong>
              </Box>

              <Button
                className="lz-checkout-button"
                onClick={proceedOrderHandler}
                endIcon={<ArrowForwardIcon />}
                fullWidth
              >
                Proceed to Checkout
              </Button>

              <p className="lz-cart-note">Secure checkout · LapZone</p>
            </Box>
          )}
        </Stack>
      </Menu>
    </Box>
  );
}
