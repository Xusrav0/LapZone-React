import { Box, Container, Stack, Chip } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";
import { MemberUpdateInput } from "../../../lib/types/member";
import { Settings } from "./Settings";
import "../../../css/userPage.css";

export default function UserPage() {
  const history = useHistory();
  const { authMember } = useGlobals();

  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>(
    {
      memberNick: authMember?.memberNick,
      memberPhone: authMember?.memberPhone,
      memberAddress: authMember?.memberAddress,
      memberDesc: authMember?.memberDesc,
      memberImage: authMember?.memberImage,
    },
  );

  const [previewImage, setPreviewImage] = useState(
    authMember?.memberImage
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg",
  );

  useEffect(() => {
    if (!authMember) {
      history.replace("/");
      return;
    }

    setMemberUpdateInput({
      memberNick: authMember.memberNick,
      memberPhone: authMember.memberPhone,
      memberAddress: authMember.memberAddress,
      memberDesc: authMember.memberDesc,
      memberImage: authMember.memberImage,
    });

    setPreviewImage(
      authMember.memberImage
        ? `${serverApi}/${authMember.memberImage}`
        : "/icons/default-user.svg",
    );
  }, [authMember, history]);

  useEffect(() => {
    return () => {
      if (previewImage.startsWith("blob:")) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  if (!authMember) return null;

  return (
    <div className="user-page">
      <Container maxWidth="lg">
        <Stack className="my-page-frame">
          {/* LEFT: SETTINGS */}
          <Stack className="my-page-left">
            <Box className="menu-name">
              <h2>Modify Member Details</h2>
            </Box>

            <Settings
              memberUpdateInput={memberUpdateInput}
              setMemberUpdateInput={setMemberUpdateInput}
              setPreviewImage={setPreviewImage}
              previewImage={previewImage}
            />
          </Stack>

          {/* RIGHT: LIVE PREVIEW */}
          <Stack className="my-page-right">
            <Box className="order-info-box">
              <Box className="preview-profile-content">
                <div className="order-user-img">
                  <img
                    src={previewImage}
                    className="order-user-avatar"
                    alt="Profile"
                  />

                  <div className="order-user-icon-box">
                    <img
                      src={
                        authMember.memberType === MemberType.STORE
                          ? "/icons/laptopicon.webp"
                          : "/icons/user-badge.svg"
                      }
                      alt="Member type"
                    />
                  </div>
                </div>

                <h3 className="order-user-name">
                  {memberUpdateInput.memberNick || "Your Username"}
                </h3>

                <Chip
                  label={authMember.memberType}
                  className="member-type-chip"
                  size="small"
                />

                <div className="preview-address">
                  <LocationOnIcon />
                  <span>
                    {memberUpdateInput.memberAddress || "No address added"}
                  </span>
                </div>

                <div className="user-media-box">
                  <FacebookIcon />
                  <InstagramIcon />
                  <TelegramIcon />
                  <YouTubeIcon />
                </div>

                <div className="preview-divider" />

                <div className="preview-description">
                  <span>ABOUT</span>
                  <p>
                    {memberUpdateInput.memberDesc ||
                      "Your profile description will appear here."}
                  </p>
                </div>
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
