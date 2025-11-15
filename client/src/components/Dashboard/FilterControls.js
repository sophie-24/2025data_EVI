
import React from 'react';
import { Grid, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

function FilterControls({ filters, onFilterChange }) {
  return (
    <Grid container spacing={2} sx={{ p: 2 }}>
      <Grid item xs={4}>
        <FormControl fullWidth>
          <InputLabel>소득별</InputLabel>
          <Select
            name="income"
            value={filters.income}
            onChange={onFilterChange}
            label="소득별"
          >
            <MenuItem value="all">전체</MenuItem>
            <MenuItem value="low">1500만원 이하</MenuItem>
            <MenuItem value="medium">1500만원 - 3000만원</MenuItem>
            <MenuItem value="high">3000만원 이상</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={4}>
        <FormControl fullWidth>
          <InputLabel>가족유형</InputLabel>
          <Select
            name="familyType"
            value={filters.familyType}
            onChange={onFilterChange}
            label="가족유형"
          >
            <MenuItem value="all">전체</MenuItem>
            <MenuItem value="장애인">장애인</MenuItem>
            <MenuItem value="다문화가구">다문화가구</MenuItem>
            <MenuItem value="1인가구">1인가구</MenuItem>
            <MenuItem value="2인가구">2인가구</MenuItem>
            <MenuItem value="3인가구">3인가구</MenuItem>
            <MenuItem value="4인가구">4인가구</MenuItem>
            <MenuItem value="5인가구이상">5인가구 이상</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={4}>
        <FormControl fullWidth>
          <InputLabel>거주지별</InputLabel>
          <Select
            name="housing"
            value={filters.housing}
            onChange={onFilterChange}
            label="거주지별"
          >
            <MenuItem value="all">전체</MenuItem>
            <MenuItem value="옥탑">옥탑</MenuItem>
            <MenuItem value="반지하">반지하</MenuItem>
            <MenuItem value="단독주택">단독주택</MenuItem>
            <MenuItem value="아파트">아파트</MenuItem>
            <MenuItem value="연립주택">연립주택</MenuItem>
            <MenuItem value="다세대주택">다세대주택</MenuItem>
            <MenuItem value="영구임대">영구임대</MenuItem>
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );
}

export default FilterControls;
