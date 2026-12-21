import {
  Box,
  Button,
  Container,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import { NavLink, useHistory, useLocation } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import Logout from "@mui/icons-material/Logout";
import GooeyNav from "../../../component/GooeyNav";

interface OtherNavbarProps {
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

export default function OtherNavbar(props: OtherNavbarProps) {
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

  const activeIndex = Math.max(
    0,
    navItems.findIndex(
      (item) =>
        item.path === location.pathname ||
        (item.path !== "/" && location.pathname.startsWith(`${item.path}/`)),
    ),
  );

  return (
    <div className="other-navbar">
      <Container className="navbar-container">
        <Stack className="menu">
          <Box>
            <NavLink to="/">
              <div className="home-logos">
                <div className="home-logo">Lap</div>
                <div className="home-logo1">Zone.</div>
              </div>
            </NavLink>
          </Box>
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

            {/* BASKET*/}
            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
            />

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
                    ? `${serverApi}/${authMember?.memberImage}`
                    : "/icons/default-user.svg"
                }
                aria-haspopup={"true"}
                onClick={handleLogoutClick}
                alt="User avatar"
              />
            )}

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
      </Container>
    </div>
  );
}
