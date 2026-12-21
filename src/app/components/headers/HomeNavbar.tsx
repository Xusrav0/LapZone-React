import React from "react";
import {
  Box,
  Button,
  Container,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import Logout from "@mui/icons-material/Logout";
import { NavLink, useHistory, useLocation } from "react-router-dom";

import Basket from "./Basket";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";

import InfiniteSpiral from "../../../component/InfiniteSpiral";
import GooeyNav from "../../../component/GooeyNav";

const images = [
  { src: "/img/Mac-logo.webp", alt: "Apple Logo" },
  { src: "/img/acer-logo.webp", alt: "Acer Logo" },
  { src: "/img/razer-logo.png", alt: "Razer Logo" },
  { src: "/img/lenov-logo.webp", alt: "Lenovo Logo" },
  { src: "/img/hp-brand-logo.webp", alt: "HP Logo" },
];

interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}

export default function HomeNavbar(props: HomeNavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;

  const { authMember } = useGlobals();

  const history = useHistory();
  const location = useLocation();

  // Navigation items
  const navItems = [
    { label: "Home", href: "#", path: "/" },
    { label: "Products", href: "#", path: "/products" },
    ...(authMember
      ? [
          { label: "Orders", href: "#", path: "/orders" },
          { label: "My Page", href: "#", path: "/member-page" },
        ]
      : []),
    { label: "Help", href: "#", path: "/help" },
  ];

  // Keep the active navigation item synchronized with the current route
  const activeIndex = Math.max(
    0,
    navItems.findIndex(
      (item) =>
        item.path === location.pathname ||
        (item.path !== "/" && location.pathname.startsWith(`${item.path}/`)),
    ),
  );

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <Stack className="menu">
          {/* LOGO */}
          <Box>
            <NavLink to="/">
              <div className="home-logos">
                <div className="home-logo">Lap</div>
                <div className="home-logo1">Zone.</div>
              </div>
            </NavLink>
          </Box>

          {/* NAVIGATION, BASKET AND ACCOUNT */}
          <Stack className="links">
            <GooeyNav
              items={navItems}
              activeIndex={activeIndex}
              theme="dark"
              size="md"
              frame={false}
              particleCount={8}
              spread={28}
              animationTime={520}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.2}
              hoverEffect
              // @ts-ignore
              onChange={(index, item) => {
                history.push(item.path);
              }}
              color={undefined}
              activeTextColor={undefined}
              style={undefined}
            />

            {/* BASKET */}
            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
            />

            {/* LOGIN / USER AVATAR */}
            {!authMember ? (
              <Box>
                <Button
                  variant="contained"
                  className="login-button"
                  onClick={() => setLoginOpen(true)}
                >
                  Login
                </Button>
              </Box>
            ) : (
              <img
                className="user-avatar"
                src={
                  authMember?.memberImage
                    ? `${serverApi}/${authMember.memberImage}`
                    : "/icons/default-user.svg"
                }
                aria-haspopup="true"
                onClick={handleLogoutClick}
                alt="User avatar"
              />
            )}

            {/* LOGOUT MENU */}
            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={Boolean(anchorEl)}
              onClose={handleCloseLogout}
              onClick={handleCloseLogout}
              disableScrollLock
              PaperProps={{
                elevation: 0,
                sx: {
                  mt: 1.5,
                  width: 240,
                  overflow: "visible",
                  borderRadius: "16px",
                  fontFamily: '"Inter", sans-serif',
                  color: "#e5e7eb",
                  background:
                    "linear-gradient(160deg, #0f172a 0%, #172554 100%)",
                  border: "1px solid rgba(117, 169, 255, 0.25)",
                  boxShadow: "0 18px 40px rgba(0, 0, 0, 0.6)",
                  "& .MuiList-root": { padding: 0 },
                  "&:before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    right: 20,
                    width: 12,
                    height: 12,
                    background: "#0f172a",
                    borderLeft: "1px solid rgba(117, 169, 255, 0.25)",
                    borderTop: "1px solid rgba(117, 169, 255, 0.25)",
                    transform: "translateY(-50%) rotate(45deg)",
                  },
                },
              }}
              MenuListProps={{ disablePadding: true }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              {/* USER HEADER */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  p: 2,
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <img
                  src={
                    authMember?.memberImage
                      ? `${serverApi}/${authMember.memberImage}`
                      : "/icons/default-user.svg"
                  }
                  alt="User"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid #75a9ff",
                  }}
                />
                <Box sx={{ minWidth: 0 }}>
                  <Box
                    sx={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#f8f8ff",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {authMember?.memberNick}
                  </Box>
                  <Box
                    sx={{ fontSize: 12, color: "#75a9ff", letterSpacing: 0.5 }}
                  >
                    LapZone member
                  </Box>
                </Box>
              </Box>

              {/* ITEMS */}
              <Box sx={{ p: 0.75 }}>
                {[
                  { label: "My Page", path: "/member-page" },
                  { label: "Orders", path: "/orders" },
                ].map((item) => (
                  <MenuItem
                    key={item.path}
                    onClick={() => history.push(item.path)}
                    sx={{
                      justifyContent: "flex-start",
                      borderRadius: "10px",
                      px: 1.5,
                      py: 1,
                      fontFamily: "inherit",
                      fontSize: 14.5,
                      color: "#d1d5db",
                      "&:hover": {
                        background: "rgba(55, 118, 204, 0.22)",
                        color: "#fff",
                      },
                    }}
                  >
                    {item.label}
                  </MenuItem>
                ))}

                <Box
                  sx={{
                    my: 0.5,
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                />

                <MenuItem
                  onClick={handleLogoutRequest}
                  sx={{
                    justifyContent: "flex-start",
                    gap: 1.5,
                    borderRadius: "10px",
                    px: 1.5,
                    py: 1.1,
                    fontFamily: "inherit",
                    fontSize: 14.5,
                    fontWeight: 500,
                    color: "#d1d5db",
                    "&:hover": {
                      background: "rgba(239, 68, 68, 0.15)",
                      color: "#f87171",
                      "& .MuiListItemIcon-root": { color: "#f87171" },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      color: "#9ca3af",
                      transition: "color .2s",
                    }}
                  >
                    <Logout fontSize="small" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Box>
            </Menu>
          </Stack>
        </Stack>

        {/* HERO SECTION */}
        <Stack className="header-frame">
          <Stack className="detail">
            <Box className="hero-kicker">POWER. PRECISION. PERFORMANCE.</Box>

            <Box component="h1" className="head-main-txt">
              <span>Find Your</span>
              <span className="hero-title-accent">Perfect</span>
              <span className="hero-title-accent">Laptop</span>
            </Box>

            <Box className="wel-txt">
              Discover powerful laptops designed for work, gaming, and
              creativity.
            </Box>

            <Box className="signup">
              {!authMember ? (
                <Button
                  variant="contained"
                  className="signup-button"
                  onClick={() => setSignupOpen(true)}
                >
                  Create Account
                </Button>
              ) : null}
            </Box>
          </Stack>

          {/* INFINITE SPIRAL */}
          <Stack className="logo-frame">
            <div
              style={{
                height: "600px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <InfiniteSpiral
                items={images as never[]}
                animationMode="auto"
                speed={0.55}
                radius={170}
                cardWidth={100}
                cardHeight={100}
                verticalSpacing={60}
                perspective={1000}
                cardRadius={10}
                centerScale={1.2}
                edgeBlur={6}
                cardsPerTurn={7}
                pauseOnHover
                direction="up"
                rotation={0}
                cardTilt={0}
                edgeFade={0.3}
                imageFit="cover"
                grayscale={1}
              />
            </div>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
