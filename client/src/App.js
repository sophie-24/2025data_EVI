
import React, { useState } from 'react';
import { Container, Box, Tabs, Tab, Typography, Grid } from '@mui/material';
import DashboardPage from './pages/DashboardPage';
import MockDataPage from './pages/MockDataPage';

function App() {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        EVI Dashboard
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={2}> {/* Left column for tabs */}
          <Tabs
            orientation="vertical"
            variant="scrollable"
            value={selectedTab}
            onChange={handleTabChange}
            sx={{ borderRight: 1, borderColor: 'divider', minHeight: '80vh' }}
          >
            <Tab label="대시보드 (Dashboard)" />
            <Tab label="임의데이터 설정 (Mock Data)" />
          </Tabs>
        </Grid>
        <Grid item xs={10}> {/* Right column for content */}
          <Box sx={{ p: 2, minHeight: '80vh' }}>
            {selectedTab === 0 && <DashboardPage />}
            {selectedTab === 1 && <MockDataPage />}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;
