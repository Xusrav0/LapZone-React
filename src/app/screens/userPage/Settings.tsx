import { Box, Button } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import { useState } from "react";
import { useGlobals } from "../../hooks/useGlobals";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../components/sweetAlert";
import { Messages, serverApi } from "../../../lib/config";
import MemberService from "../../services/MemberService";

interface SettingsProps {
  memberUpdateInput: MemberUpdateInput;
  setMemberUpdateInput: React.Dispatch<React.SetStateAction<MemberUpdateInput>>;
  previewImage: string;
  setPreviewImage: React.Dispatch<React.SetStateAction<string>>;
}

export function Settings({
  memberUpdateInput,
  setMemberUpdateInput,
  previewImage,
  setPreviewImage,
}: SettingsProps) {
  const { authMember, setAuthMember } = useGlobals();
  const [loading, setLoading] = useState(false);

  const handleChange = (e: T) => {
    const { name, value } = e.target;

    setMemberUpdateInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageViewer = (e: T) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      sweetErrorHandling(Messages.error5).then();
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      sweetErrorHandling("Image size must be less than 5MB").then();
      e.target.value = "";
      return;
    }

    setMemberUpdateInput((prev) => ({
      ...prev,
      memberImage: file,
    }));

    setPreviewImage(URL.createObjectURL(file));
  };

  const handleReset = () => {
    if (!authMember) return;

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
  };

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      if (
        !memberUpdateInput.memberNick?.trim() ||
        !memberUpdateInput.memberPhone?.trim()
      ) {
        throw new Error(Messages.error3);
      }

      setLoading(true);

      const memberService = new MemberService();

      const result = await memberService.updateMember(memberUpdateInput);

      setAuthMember(result);

      setPreviewImage(
        result.memberImage
          ? `${serverApi}/${result.memberImage}`
          : "/icons/default-user.svg",
      );

      setMemberUpdateInput({
        memberNick: result.memberNick,
        memberPhone: result.memberPhone,
        memberAddress: result.memberAddress,
        memberDesc: result.memberDesc,
        memberImage: result.memberImage,
      });

      await sweetTopSmallSuccessAlert("Profile Updated Successfully!", 1000);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="settings">
      {/* PROFILE IMAGE */}
      <Box className="member-media-frame">
        <img src={previewImage} className="mb-image" alt="Profile preview" />

        <Box className="media-change-box">
          <span>Profile Picture</span>
          <p>Upload a new image for your account.</p>
          <p>JPG or PNG · Maximum 5MB</p>

          <Button
            component="label"
            variant="outlined"
            className="upload-button"
            startIcon={<CloudUploadOutlinedIcon />}
          >
            Choose Image
            <input
              type="file"
              hidden
              accept="image/jpeg,image/png"
              onChange={handleImageViewer}
            />
          </Button>
        </Box>
      </Box>

      {/* USERNAME */}
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">Username</label>
          <input
            className="spec-input"
            type="text"
            name="memberNick"
            placeholder="Enter your username"
            value={memberUpdateInput.memberNick ?? ""}
            onChange={handleChange}
          />
        </div>
      </Box>

      {/* PHONE + ADDRESS */}
      <Box className="input-frame">
        <div className="short-input">
          <label className="spec-label">Phone Number</label>
          <input
            className="spec-input"
            type="text"
            name="memberPhone"
            placeholder="Enter phone number"
            value={memberUpdateInput.memberPhone ?? ""}
            onChange={handleChange}
          />
        </div>

        <div className="short-input">
          <label className="spec-label">Address</label>
          <input
            className="spec-input"
            type="text"
            name="memberAddress"
            placeholder="Enter your address"
            value={memberUpdateInput.memberAddress ?? ""}
            onChange={handleChange}
          />
        </div>
      </Box>

      {/* DESCRIPTION */}
      <Box className="input-frame">
        <div className="long-input">
          <label className="spec-label">
            About You
            <span className="character-count">
              {(memberUpdateInput.memberDesc || "").length}/300
            </span>
          </label>

          <textarea
            className="spec-textarea"
            name="memberDesc"
            maxLength={300}
            placeholder="Tell customers something about yourself or your store..."
            value={memberUpdateInput.memberDesc ?? ""}
            onChange={handleChange}
          />
        </div>
      </Box>

      {/* ACTIONS */}
      <Box className="save-box">
        <Button
          className="reset-button"
          variant="outlined"
          startIcon={<RestartAltIcon />}
          onClick={handleReset}
          disabled={loading}
        >
          Reset
        </Button>

        <Button
          className="save-button"
          variant="contained"
          startIcon={<SaveOutlinedIcon />}
          onClick={handleSubmitButton}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </Box>
    </Box>
  );
}
