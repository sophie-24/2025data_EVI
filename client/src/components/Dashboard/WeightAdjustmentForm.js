
import React from 'react';
import { Box, Typography, Slider, Button, Paper, Grid } from '@mui/material';

const marks = [
  { value: 0, label: '0' },
  { value: 0.25, label: '0.25' },
  { value: 0.5, label: '0.5' },
  { value: 0.75, label: '0.75' },
  { value: 1, label: '1' },
];

// 가중치별 설명 매핑
const weightDescriptions = {
  w1: '에너지 사용량 편차',
  w2: '소득 취약성',
  w3: '사회적 취약성',
  w4: '생활 징후',
  w_hei: '주거 에너지 비효율',
  w_ahs: '쉼터 접근성',
  w_aui: '에너지 바우처 사용 지수',
};

// 가중치 키를 표시명으로 변환
const getWeightLabel = (key) => {
  if (key.startsWith('w_')) {
    return key.replace('w_', '').toUpperCase();
  }
  return key.replace('w', 'Z');
};

function WeightAdjustmentForm({ weights, onWeightChange, onSimulate }) {
  const handleSliderChange = (name) => (event, newValue) => {
    onWeightChange(name, newValue);
  };

  return (
    <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom>EVI 가중치 시뮬레이션</Typography>
      <Grid container spacing={2}>
        {Object.entries(weights).map(([key, value]) => (
          <Grid item xs={12} sm={6} md={4} key={key}>
            <Typography gutterBottom>
              {getWeightLabel(key)} 가중치 ({weightDescriptions[key] || key})
            </Typography>
            <Slider
              value={value}
              onChange={handleSliderChange(key)}
              aria-labelledby={`${key}-slider`}
              valueLabelDisplay="auto"
              step={0.01}
              marks={marks}
              min={0}
              max={1}
            />
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="contained" onClick={onSimulate}>
          시뮬레이션 적용
        </Button>
      </Box>
    </Paper>
  );
}

export default WeightAdjustmentForm;
