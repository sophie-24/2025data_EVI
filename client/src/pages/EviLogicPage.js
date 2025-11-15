
import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, Grid } from '@mui/material';

function EviLogicPage() {
  const [logicData, setLogicData] = useState(null);

  useEffect(() => {
    fetch('/api/evi-logic')
      .then(res => res.json())
      .then(data => setLogicData(data));
  }, []);

  if (!logicData) return <div>Loading...</div>;

  const { inputs, outputs } = logicData;

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>EVI 계산 로직 시뮬레이션</Typography>
      <Paper elevation={3} sx={{ padding: 2 }}>
        <Typography variant="h6">입력 데이터 (Sample)</Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={6}>전력 사용량 (현재/평시): {inputs.powerUsage.current} / {inputs.powerUsage.normal} kWh</Grid>
          <Grid item xs={6}>소득 (개인/지역평균): {inputs.income} / {inputs.regionAverageIncome} 만원</Grid>
          <Grid item xs={6}>65세 이상 인구 비율: {inputs.seniorRatio.toFixed(2)}%</Grid>
          <Grid item xs={6}>마지막 거래 후 경과 시간: {inputs.hoursSinceLastTransaction}시간</Grid>
        </Grid>
      </Paper>

      <Paper elevation={3} sx={{ padding: 2, mt: 3 }}>
        <Typography variant="h6">계산 결과</Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6} md={3}><Typography><b>Z₁ (전력 사용 편차):</b> {outputs.z1.toFixed(2)}</Typography></Grid>
          <Grid item xs={12} sm={6} md={3}><Typography><b>Z₂ (소득 제약도):</b> {outputs.z2.toFixed(2)}</Typography></Grid>
          <Grid item xs={12} sm={6} md={3}><Typography><b>Z₃ (사회적 취약성):</b> {outputs.z3.toFixed(2)}</Typography></Grid>
          <Grid item xs={12} sm={6} md={3}><Typography><b>Z₄ (활동 부재):</b> {outputs.z4.toFixed(2)}</Typography></Grid>
        </Grid>
        <Typography variant="h5" sx={{ mt: 3 }}>
          최종 EVI 점수: {outputs.eviScore.toFixed(2)}
        </Typography>
      </Paper>
    </Box>
  );
}

export default EviLogicPage;
