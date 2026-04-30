import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";

import rawData from "../../data/data.json";

const SidebarList = ({ open, navigate, activeCategory }) => {
  const categories = [...new Set(rawData.map((i) => i.category))];

  return (
    <List>
      {/* Home */}
      <ListItem disablePadding>
        <ListItemButton onClick={() => navigate("/")}>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText
            primary="Home"
            sx={{ opacity: open ? 1 : 0 }}
          />
        </ListItemButton>
      </ListItem>

      {/* Categories */}
      {categories.map((cat, i) => (
        <ListItem key={i} disablePadding>
          <ListItemButton
            selected={activeCategory === cat}
            onClick={() => navigate(`/?category=${cat}`)}
          >
            <ListItemIcon>
              {i % 2 === 0 ? <InboxIcon /> : <MailIcon />}
            </ListItemIcon>
            <ListItemText
              primary={cat}
              sx={{ opacity: open ? 1 : 0 }}
            />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};

export default SidebarList;