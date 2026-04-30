import rawData from "../data/data.json";
import { useNavigate, useLocation } from "react-router-dom";
import { Grid, Typography, Box } from "@mui/material";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const selectedCategory = query.get("category");

  const dataWithIndex = rawData.map((item, index) => ({
    ...item,
    originalIndex: index,
  }));

  const filtered = selectedCategory
    ? dataWithIndex.filter((i) => i.category === selectedCategory)
    : dataWithIndex;

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Products
      </Typography>

      <Grid container spacing={3}>
        {filtered.map((item) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={item.originalIndex}
          >
            <ProductCard
              item={item}
              onClick={() => navigate(`/item/${item.originalIndex}`)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;