// HALAMAN (2) KARYA

import { useState } from "react";
import { Box, Dialog } from "@mui/material";

import { karyaGridSx } from "../style/sxStyles";

import { certs } from "../data/certs";
import PageTitle from "../components/ui/PageTitle";
import ImageCard from "../components/ui/ImageCard";
import ImageModal from "../components/ui/ImageModal";

const Karya = () => {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [selectedAbstract, setSelectedAbstract] = useState(null);

  return (
    <>
      <PageTitle>Karya</PageTitle>

      <Box sx={karyaGridSx}>
        {certs.map((c, i) => (
          <ImageCard
            key={c.id}
            img={c.img}
            title={c.title}
            issuer={c.issuer}
            date={c.date}
            onClick={() => setSelectedIdx(i)}
            infoText={c.abstract}
            onInfoClick={() => setSelectedAbstract(c)}
          />
        ))}
      </Box>

      {selectedIdx !== null && (
        <ImageModal
          open={true}
          onClose={() => setSelectedIdx(null)}
          img={certs[selectedIdx].img}
          title={certs[selectedIdx].title}
          issuer={certs[selectedIdx].issuer}
          date={certs[selectedIdx].date}
        />
      )}

      <Dialog
        open={selectedAbstract !== null}
        onClose={() => setSelectedAbstract(null)}
        maxWidth="sm"
        fullWidth
      >
        <Box sx={{ p: { xs: 3, sm: 4 } }}>
          <Box component="h2" sx={{ mt: 0, mb: 2, color: "primary.main" }}>
            Abstrak
          </Box>
          <Box component="p" sx={{ m: 0, lineHeight: 1.7, whiteSpace: "pre-line" }}>
            {selectedAbstract?.abstract}
          </Box>
        </Box>
      </Dialog>
    </>
  );
};

export default Karya;
