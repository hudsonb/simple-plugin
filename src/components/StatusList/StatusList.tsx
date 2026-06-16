import React from 'react';
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
  Chip,
} from '@material-ui/core';
import { useTheme } from '@material-ui/core/styles';
import FiberManualRecordIcon from '@material-ui/icons/FiberManualRecord';

interface StatusItem {
  name: string;
  status: 'active' | 'pending' | 'error';
  description: string;
}

export const StatusList = () => {
  const theme = useTheme();
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const styles = {
    paper: {
      padding: theme.spacing(2),
      marginBottom: theme.spacing(2),
    },
    list: {
      width: '100%',
    },
    listItem: {
      borderRadius: theme.shape.borderRadius,
      marginBottom: theme.spacing(1),
      transition: 'background-color 0.2s ease-in-out',
    },
    listItemHover: {
      backgroundColor: theme.palette.action.hover,
    },
    listItemIcon: {
      minWidth: 40,
    },
    statusIcon: {
      fontSize: 12,
    },
    chip: {
      marginLeft: 'auto',
      fontWeight: 500,
    },
  };

  const statusItems: StatusItem[] = [
    { name: 'Service A', status: 'active', description: 'Running smoothly' },
    { name: 'Service B', status: 'active', description: 'All systems operational' },
    { name: 'Service C', status: 'pending', description: 'Deployment in progress' },
    { name: 'Service D', status: 'active', description: 'Healthy' },
    { name: 'Service E', status: 'error', description: 'Needs attention' },
  ];

  const getIconStyle = (status: StatusItem['status']) => {
    switch (status) {
      case 'active':
        return { color: theme.palette.success.main };
      case 'pending':
        return { color: theme.palette.warning.main };
      case 'error':
        return { color: theme.palette.error.main };
      default:
        return {};
    }
  };

  const getChipStyle = (status: StatusItem['status']) => {
    switch (status) {
      case 'active':
        return {
          backgroundColor: theme.palette.success.light,
          color: theme.palette.success.contrastText,
        };
      case 'pending':
        return {
          backgroundColor: theme.palette.warning.light,
          color: theme.palette.warning.contrastText,
        };
      case 'error':
        return {
          backgroundColor: theme.palette.error.light,
          color: theme.palette.error.contrastText,
        };
      default:
        return {};
    }
  };

  return (
    <Paper style={styles.paper}>
      <Typography variant="h6" gutterBottom>
        Service Status
      </Typography>
      <List style={styles.list}>
        {statusItems.map((item, index) => (
          <ListItem
            key={index}
            style={{
              ...styles.listItem,
              ...(hoveredIndex === index ? styles.listItemHover : {}),
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <ListItemIcon style={styles.listItemIcon}>
              <FiberManualRecordIcon
                style={{
                  ...styles.statusIcon,
                  ...getIconStyle(item.status),
                }}
              />
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              secondary={item.description}
            />
            <Chip
              label={item.status}
              size="small"
              style={{
                ...styles.chip,
                ...getChipStyle(item.status),
              }}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};
