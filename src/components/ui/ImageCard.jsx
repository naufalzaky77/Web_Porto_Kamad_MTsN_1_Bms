// REUSEABLE KARTU UNTUK MENAMPILKAN FOTO

import { Box, IconButton, Tooltip } from "@mui/material";
import PropTypes from "prop-types";

import {
  imageCardSx,
  imageCardImgSx,
  imageCardImgMasonrySx,
  imageCardTitleSx,
  imageCardSubSx,
  imageCardDateSx,
} from "../../style/sxStyles";

const ImageCard = ({
  img,
  title,
  issuer,
  date,
  onClick,
  infoText,
  onInfoClick,
  variant = "grid",
}) => {
  const imgSx = variant === "masonry" ? imageCardImgMasonrySx : imageCardImgSx;

  return (
    <Box sx={imageCardSx}>
      <Box sx={{ position: "relative" }}>
        <Box
          component="button"
          type="button"
          onClick={onClick}
          aria-label={`Buka gambar ${title}`}
          sx={{
            display: "block",
            width: "100%",
            p: 0,
            border: 0,
            background: "transparent",
            cursor: "pointer",
          }}
        >
          <Box component="img" src={img} alt={title} sx={imgSx} />
        </Box>

        {infoText && (
          <Tooltip title="Lihat abstrak" placement="left">
            <IconButton
              aria-label={`Lihat abstrak ${title}`}
              onClick={onInfoClick}
              sx={{
                position: "absolute",
                top: 10,
                right: 10,
                width: 36,
                height: 36,
                color: "primary.main",
                bgcolor: "background.paper",
                boxShadow: 2,
                "&:hover": { bgcolor: "background.paper" },
              }}
            >
              <Box component="span" sx={{ fontWeight: 800, fontSize: "1.1rem" }}>
                i
              </Box>
            </IconButton>
          </Tooltip>
        )}
      </Box>

      <Box
        component="button"
        type="button"
        onClick={onClick}
        sx={{
          p: 0,
          border: 0,
          background: "transparent",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <Box sx={{ pb: "21px" }}>
          <Box
            component="strong"
            sx={{ ...imageCardTitleSx, display: "block", pt: "21px" }}
          >
            {title}
          </Box>

          <Box component="div" sx={imageCardSubSx}>
            {issuer}
          </Box>
          {date && (
            <Box component="div" sx={imageCardDateSx}>
              {date}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

ImageCard.propTypes = {
  img: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  issuer: PropTypes.string,
  date: PropTypes.string,
  onClick: PropTypes.func.isRequired,
  infoText: PropTypes.string,
  onInfoClick: PropTypes.func,
  variant: PropTypes.oneOf(["grid", "masonry"]),
};

export default ImageCard;
