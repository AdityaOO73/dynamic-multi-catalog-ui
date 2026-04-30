import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
} from "@mui/material";

const ProductCard = ({ item, onClick }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: "pointer",
        transition: "0.3s",
        height: 260,
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
        boxShadow: 2,
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 5,
        },
      }}
    >
      {/* Image container */}
      <Box
        sx={{
          height: 140,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f5f5f5",
        }}
      >
        <CardMedia
          component="img"
          image={item.image}
          sx={{
            maxHeight: "100%",
            maxWidth: "100%",
            objectFit: "contain",
          }}
        />
      </Box>

      {/* Content */}
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          p: 1.5,
        }}
      >
        {/* Title (strict 2-line clamp) */}
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 600,
            lineHeight: "1.3",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: "36px", // ensures same height
          }}
        >
          {item.itemname}
        </Typography>

        {/* Category */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.5 }}
        >
          {item.category}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ProductCard;