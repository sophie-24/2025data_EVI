
import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';

function SummaryCards({ data }) {
  const totalRegions = data.length;
  const totalVulnerable = data.reduce((sum, region) => sum + region.vulnerableCount, 0);
  const totalAnomalies = data.reduce((sum, region) => sum + region.anomalyCount, 0);
  const highRiskRegions = data.filter(r => r.eviScore > 70).length;

  const cardStyle = { p: 2, textAlign: 'center' };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <Paper elevation={3} sx={cardStyle}>
          <Typography variant="h6">총 관리 지역</Typography>
          <Typography variant="h4">{totalRegions}</Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Paper elevation={3} sx={cardStyle}>
          <Typography variant="h6">EVI 고위험 지역</Typography>
          <Typography variant="h4" color="error">{highRiskRegions}</Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Paper elevation={3} sx={cardStyle}>
          <Typography variant="h6">취약계층 인원</Typography>
          <Typography variant="h4">{totalVulnerable}</Typography>
        </Paper>
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <Paper elevation={3} sx={cardStyle}>
          <Typography variant="h6">이상 징후 감지</Typography>
          <Typography variant="h4" color="warning.main">{totalAnomalies}</Typography>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default SummaryCards;
