
import React, { useState, useEffect, useCallback } from 'react';
import { Grid, Paper, FormControl, InputLabel, Select, MenuItem, Box, CircularProgress, Alert } from '@mui/material';
import SummaryCards from '../components/Dashboard/SummaryCards';
import EviHeatmap from '../components/Dashboard/EviHeatmap';
import VulnerableList from '../components/Dashboard/VulnerableList';
import LifeSignsMonitor from '../components/Dashboard/LifeSignsMonitor';
import HeatwaveAlert from '../components/Dashboard/HeatwaveAlert';
import FilterControls from '../components/Dashboard/FilterControls';
import WeightAdjustmentForm from '../components/Dashboard/WeightAdjustmentForm';
import EviFormulaDisplay from '../components/Dashboard/EviFormulaDisplay';

function DashboardPage() {
  const [dashboardData, setDashboardData] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [filters, setFilters] = useState({
    income: 'all',
    familyType: 'all',
    housing: 'all',
  });
  const [customWeights, setCustomWeights] = useState({
    w1: 0.25, w2: 0.15, w3: 0.15, w4: 0.15, w_hei: 0.1, w_ahs: 0.1, w_aui: 0.1
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSimulating, setIsSimulating] = useState(false);
  const [apiError, setApiError] = useState(null);

  // Data fetching logic with improved error handling
  const fetchData = useCallback(async (isSimulation) => {
    const url = isSimulation ? '/api/dashboard/simulate' : '/api/dashboard';
    const options = isSimulation ? {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(customWeights),
    } : {};

    try {
      const res = await fetch(url, options);
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: 'An unknown error occurred.' }));
        throw new Error(`API Error: ${res.status} ${res.statusText}. ${errorData.message || ''}`);
      }
      const data = await res.json();
      setDashboardData(data);
      setApiError(null); // Clear any previous errors on success
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      setApiError(error.message);
      setDashboardData([]); // Set to empty array on error to prevent .map() crash
    }
  }, [customWeights]);

  // Effect for initial data load
  useEffect(() => {
    setIsLoading(true);
    fetchData(false).finally(() => setIsLoading(false));
  }, [fetchData]);

  // Effect for handling simulation
  useEffect(() => {
    if (isSimulating) {
      setIsLoading(true);
      fetchData(true).finally(() => {
        setIsLoading(false);
        setIsSimulating(false); // Reset simulation trigger
      });
    }
  }, [isSimulating, fetchData]);

  // Effect to update selectedRegion whenever dashboardData changes
  useEffect(() => {
    if (dashboardData && dashboardData.length > 0) {
      const currentRegionCode = selectedRegion?.code;
      const newSelectedRegion = dashboardData.find(r => r.code === currentRegionCode) || dashboardData[0];
      setSelectedRegion(newSelectedRegion);
    } else {
      setSelectedRegion(null); // Clear selected region if there's no data
    }
  }, [dashboardData]);

  const handleSelectRegion = (regionCode) => {
    const region = dashboardData.find(r => r.code === regionCode);
    setSelectedRegion(region);
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters(prevFilters => ({ ...prevFilters, [name]: value }));
  };

  const handleWeightChange = (name, value) => {
    setCustomWeights(prevWeights => ({ ...prevWeights, [name]: value }));
  };

  const handleSimulate = () => {
    setIsSimulating(true); // Just trigger the simulation effect
  };

  if (isLoading && dashboardData.length === 0 && !apiError) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
  }

  return (
    <Grid container spacing={3}>
      {isLoading && <CircularProgress sx={{ position: 'absolute', top: '50%', left: '50%', zIndex: 9999 }} />}
      
      {apiError && (
        <Grid item xs={12}>
          <Alert severity="error">
            데이터를 불러오는 데 실패했습니다. 백엔드 서버에 문제가 발생했을 수 있습니다. (에러: {apiError})
          </Alert>
        </Grid>
      )}

      <Grid item xs={12}>
        <HeatwaveAlert data={dashboardData} />
      </Grid>

      <Grid item xs={12}>
        <SummaryCards data={dashboardData} />
      </Grid>

      <Grid item xs={12}>
        <WeightAdjustmentForm 
          weights={customWeights} 
          onWeightChange={handleWeightChange} 
          onSimulate={handleSimulate} 
        />
      </Grid>

      <Grid item xs={12}>
        <EviFormulaDisplay weights={customWeights} />
      </Grid>

      <Grid item xs={12} md={7}>
        <Paper elevation={3} sx={{ height: '600px', padding: 2 }}>
          <EviHeatmap data={dashboardData} onSelectRegion={handleSelectRegion} />
        </Paper>
      </Grid>

      <Grid item xs={12} md={5}>
        <Paper elevation={3} sx={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
            <FormControl fullWidth size="small">
              <InputLabel id="region-select-label">지역 선택</InputLabel>
              <Select
                labelId="region-select-label"
                value={selectedRegion?.code || ''}
                label="지역 선택"
                onChange={(e) => handleSelectRegion(e.target.value)}
                disabled={!dashboardData || dashboardData.length === 0}
              >
                {dashboardData && dashboardData.map((region) => (
                  <MenuItem key={region.code} value={region.code}>
                    {region.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <FilterControls filters={filters} onFilterChange={handleFilterChange} />
          <VulnerableList region={selectedRegion} filters={filters} />
          <LifeSignsMonitor region={selectedRegion} />
        </Paper>
      </Grid>
    </Grid>
  );
}

export default DashboardPage;
