
import React from 'react';
import { Paper, Typography, List, ListItem, ListItemText, Alert, Box } from '@mui/material';

function HeatwaveAlert({ data }) {
  const regionsWithAlert = data.filter(region => region.weather && region.weather.status === '폭염경보');

  if (regionsWithAlert.length === 0) {
    return null;
  }

  // ListItem의 대략적인 높이 (padding 포함)를 고려하여 5개 항목 높이 계산
  // ListItem 하나당 약 72px (기본 높이 + padding)
  const maxHeight = 72 * 5; // 5개 항목 높이

  return (
    <Paper elevation={3} sx={{ padding: 2, mb: 2 }}>
      <Alert severity="error">
        <Typography variant="h6">폭염경보 발령 지역 ({regionsWithAlert.length}개)</Typography>
      </Alert>
      <Box
        sx={{
          maxHeight: `${maxHeight}px`,
          overflowY: 'auto',
          overflowX: 'hidden',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f1f1',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#888',
            borderRadius: '4px',
            '&:hover': {
              backgroundColor: '#555',
            },
          },
        }}
      >
        <List sx={{ padding: 0 }}>
          {regionsWithAlert.map(region => (
            <ListItem key={region.code} sx={{ borderBottom: '1px solid #e0e0e0' }}>
              <ListItemText
                primary={region.name}
                secondary={`현재 온도: ${region.weather.temperature.toFixed(1)}°C`}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Paper>
  );
}

export default HeatwaveAlert;
