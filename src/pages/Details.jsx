import { useParams } from "react-router-dom";
import rawData from "../data/data.json";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Grid,
} from "@mui/material";

const Details = () => {
  const { id } = useParams();
  const item = rawData[Number(id)];

  if (!item) return <Typography>No Data</Typography>;

  return (
    <Box sx={{ maxWidth: "900px", mx: "auto" }}>
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        
        <CardMedia
          component="img"
          image={item.image}
          sx={{
            height: 300,
            objectFit: "contain",
            backgroundColor: "#f5f5f5",
          }}
        />

        <CardContent>
          <Typography variant="h5" fontWeight="bold">
            {item.itemname}
          </Typography>

          <Typography color="text.secondary" mb={2}>
            {item.category}
          </Typography>

          <Grid container spacing={2}>
            {item?.itemprops?.map((p, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <Box
                  sx={{
                    border: "1px solid #e0e0e0",
                    borderRadius: 2,
                    p: 2,
                    height: "100%",
                  }}
                >
                  <Typography fontWeight="600">
                    {p.label}
                  </Typography>

                  <Typography color="text.secondary">
                    {p.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

        </CardContent>
      </Card>
    </Box>
  );
};

export default Details;