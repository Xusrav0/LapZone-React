import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import Fade from "@material-ui/core/Fade";
import { Fab, Stack, TextField } from "@mui/material";
import styled from "styled-components";
import LoginIcon from "@mui/icons-material/Login";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  paper: {
    width: 760,
    maxWidth: "95vw",
    padding: theme.spacing(2),
    backgroundColor: "#0f1628",
    border: "1px solid #24324f",
    borderRadius: 20,
    boxShadow: "0 20px 60px rgba(34, 211, 238, 0.18)",
  },
}));

const ModalImg = styled.img`
  width: 52%;
  min-width: 0;
  object-fit: cover;
  border-radius: 14px;
`;

const formSx = {
  flex: 1,
  justifyContent: "center",
  padding: "16px 24px",
  color: "#f1f5ff",
  fontFamily: "Inter, sans-serif",
  "& .brand": { letterSpacing: "5px", color: "#75a9ff" },
  "& h2": { margin: "8px 0 24px" },
  "& .MuiTextField-root": { marginBottom: "14px" },
  "& .MuiOutlinedInput-root": {
    color: "#f1f5ff",
    backgroundColor: "#070b16",
    borderRadius: "12px",
  },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#24324f" },
  "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#22d3ee",
  },
  "& .MuiInputLabel-root, & .MuiInputLabel-root.Mui-focused": {
    color: "#9aa8c4",
  },
  "& input:-webkit-autofill": {
    WebkitBoxShadow: "0 0 0 100px #070b16 inset",
    WebkitTextFillColor: "#f1f5ff",
  },
};

const buttonSx = {
  "&&": {
    marginTop: "10px",
    width: "100%",
    color: "#070b16",
    backgroundColor: "#75a9ff",
    fontWeight: 700,
  },
  "&&:hover": { backgroundColor: "#67e8f9" },
};

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const classes = useStyles();
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/

  const handleUserName = (e: T) => {
    setMemberNick(e.target.value);
  };

  const handlePhone = (e: T) => {
    setMemberPhone(e.target.value);
  };

  const handlePassword = (e: T) => {
    setMemberPassword(e.target.value);
  };

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter" && signupOpen) {
      handleSignupRequest().then();
    } else if (e.key === "Enter" && loginOpen) {
      handleLoginRequest().then();
    }
  };

  const handleSignupRequest = async () => {
    try {
      const isFullfill =
        memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFullfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick: memberNick,
        memberPhone: memberPhone,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);

      // Saving Authenticated user
      setAuthMember(result);
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFullfill = memberNick !== "" && memberPassword !== "";
      if (!isFullfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = {
        memberNick: memberNick,
        memberPassword: memberPassword,
      };

      const member = new MemberService();
      const result = await member.login(loginInput);
      // Saving Authenticated user
      setAuthMember(result);
      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      <Modal
        className={classes.modal}
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={signupOpen}>
          <Stack className={classes.paper} direction="row">
            <ModalImg src="/img/ShieldLaptop.png" alt="Secure signup" />
            <Stack sx={formSx}>
              <span className="brand">LAPZONE</span>
              <h2>Create account</h2>
              <TextField
                id="signup-username"
                label="Username"
                onChange={handleUserName}
              />
              <TextField
                id="signup-phone"
                label="Phone number"
                onChange={handlePhone}
              />
              <TextField
                id="signup-password"
                label="Password"
                type="password"
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Fab
                sx={buttonSx}
                variant="extended"
                onClick={handleSignupRequest}
              >
                <LoginIcon sx={{ mr: 1 }} />
                Signup
              </Fab>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      <Modal
        className={classes.modal}
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 500,
        }}
      >
        <Fade in={loginOpen}>
          <Stack className={classes.paper} direction="row">
            <ModalImg src="/img/ShieldLaptop.png" alt="Secure login" />
            <Stack sx={formSx}>
              <span className="brand">LAPZONE</span>
              <h2>Welcome back</h2>
              <TextField
                id="login-username"
                label="Username"
                onChange={handleUserName}
              />
              <TextField
                id="login-password"
                label="Password"
                type="password"
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Fab
                sx={buttonSx}
                variant="extended"
                onClick={handleLoginRequest}
              >
                <LoginIcon sx={{ mr: 1 }} />
                Login
              </Fab>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
