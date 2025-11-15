
import React, { useState, useEffect } from 'react';
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Grid, Card, CardContent, CircularProgress, Alert } from '@mui/material';

// Helper component for rendering summary tables
const SummaryTable = ({ title, data }) => (
  <Card>
    <CardContent>
      <Typography variant="h6" gutterBottom>{title}</Typography>
      <TableContainer component={Paper} sx={{ maxHeight: 300 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell>항목</TableCell>
              <TableCell align="right">사용자 수</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Object.entries(data).map(([key, value]) => (
              <TableRow key={key}>
                <TableCell component="th" scope="row">{key}</TableCell>
                <TableCell align="right">{value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </CardContent>
  </Card>
);

function MockDataPage() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/mock-data-summary');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setSummary(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">데이터를 불러오는 데 실패했습니다: {error}</Alert>;
  }

  if (!summary) {
    return <Alert severity="info">요약 데이터가 없습니다.</Alert>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>임의 데이터 요약</Typography>
      
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h5">
          총 사용자 수: {summary.totalUsers?.toLocaleString()} 명
        </Typography>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <SummaryTable title="소득별 사용자 분포" data={summary.usersByIncome} />
        </Grid>
        <Grid item xs={12} md={6}>
          <SummaryTable title="가족 유형별 사용자 분포" data={summary.usersByFamilyType} />
        </Grid>
        <Grid item xs={12} md={6}>
          <SummaryTable title="주거 형태별 사용자 분포" data={summary.usersByHousingType} />
        </Grid>
        <Grid item xs={12} md={6}>
          <SummaryTable title="지역별 사용자 분포" data={summary.usersByRegion} />
        </Grid>
      </Grid>
    </Box>
  );
}

export default MockDataPage;

