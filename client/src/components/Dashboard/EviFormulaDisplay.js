import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

// 가중치 키를 표시명으로 변환
const getWeightLabel = (key) => {
  if (key.startsWith('w_')) {
    return key.replace('w_', '').toUpperCase();
  }
  return key.replace('w', 'Z');
};

function EviFormulaDisplay({ weights }) {
  const formulaParts = Object.entries(weights)
    .map(([key, value]) => `${value.toFixed(2)} * ${getWeightLabel(key)}`)
    .join(' + ');

  return (
    <Paper elevation={3} sx={{ p: 2, mt: 2, mb: 2 }}>
      <Typography variant="h6" gutterBottom>
        EVI 산출 공식
      </Typography>
      <Box
        sx={{
          p: 2,
          backgroundColor: 'grey.100',
          borderRadius: 1,
          fontFamily: 'monospace',
          fontSize: '1rem',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
        }}
      >
        EVI = {formulaParts}
      </Box>
    </Paper>
  );
}

export default EviFormulaDisplay;
