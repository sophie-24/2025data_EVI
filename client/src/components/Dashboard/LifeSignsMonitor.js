
import React from 'react';
import { Box, Typography, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { ReportProblem } from '@mui/icons-material';

function LifeSignsMonitor({ region }) {
  // region이 null이거나 users가 없을 경우 렌더링하지 않음
  if (!region || !region.users) {
    return (
      <Box sx={{ p: 2, borderTop: '1px solid #eee' }}>
        <Typography variant="h6">생활 징후(Z₄) 이상 감지</Typography>
        <Typography sx={{mt: 1, color: 'text.secondary'}}>지역을 선택해주세요.</Typography>
      </Box>
    );
  }

  const anomalyUsers = region.users.filter(u => u.isAnomaly);

  return (
    <Box sx={{ p: 2, borderTop: '1px solid #eee' }}>
      <Typography variant="h6">생활 징후(Z₄) 이상 감지</Typography>
      <List>
        {anomalyUsers.length > 0 ? anomalyUsers.map(user => (
          <ListItem key={user.id}>
            <ListItemIcon><ReportProblem color="error" /></ListItemIcon>
            <ListItemText 
              primary={`${user.name} (${user.age}세)`}
              secondary={`마지막 활동 후 ${user.zScores.z4 === 100 ? '72시간 이상' : '48시간 이상'} 경과`}
            />
          </ListItem>
        )) : (
          <Typography sx={{mt: 1, color: 'text.secondary'}}>이상 감지 내역이 없습니다.</Typography>
        )}
      </List>
    </Box>
  );
}

export default LifeSignsMonitor;
