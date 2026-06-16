import React from 'react';
import { Paper, Typography, Grid } from '@material-ui/core';
import { useTheme } from '@material-ui/core/styles';
import InfoIcon from '@material-ui/icons/Info';
import TrendingUpIcon from '@material-ui/icons/TrendingUp';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';

export const InfoPanel = () => {
  const theme = useTheme();
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const styles = {
    paper: {
      padding: theme.spacing(3),
      marginBottom: theme.spacing(2),
      backgroundColor: theme.palette.background.paper,
    },
    infoItem: {
      display: 'flex',
      alignItems: 'center',
      padding: theme.spacing(2),
      borderRadius: theme.shape.borderRadius,
      backgroundColor: theme.palette.background.default,
      transition: 'all 0.3s ease-in-out',
    },
    infoItemHover: {
      backgroundColor: theme.palette.action.hover,
      transform: 'translateY(-2px)',
    },
    icon: {
      marginRight: theme.spacing(2),
      color: theme.palette.primary.main,
      fontSize: 32,
    },
    text: {
      fontSize: 14,
      color: theme.palette.text.secondary,
    },
    value: {
      fontSize: 18,
      fontWeight: 600,
      color: theme.palette.text.primary,
    },
  };

  const infoItems = [
    { Icon: InfoIcon, label: 'Total Items', value: '42' },
    { Icon: TrendingUpIcon, label: 'Active', value: '38' },
    { Icon: CheckCircleIcon, label: 'Completed', value: '4' },
  ];

  return (
    <Paper style={styles.paper}>
      <Typography variant="h6" gutterBottom>
        Information Panel
      </Typography>
      <Grid container spacing={2}>
        {infoItems.map((item, index) => {
          const Icon = item.Icon;

          return (
            <Grid item xs={12} sm={4} key={index}>
              <div
                style={{
                  ...styles.infoItem,
                  ...(hoveredIndex === index ? styles.infoItemHover : {}),
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Icon style={styles.icon} />
                <div>
                  <Typography style={styles.text}>{item.label}</Typography>
                  <Typography style={styles.value}>{item.value}</Typography>
                </div>
              </div>
            </Grid>
          );
        })}
      </Grid>
    </Paper>
  );
};
