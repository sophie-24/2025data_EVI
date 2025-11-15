
import React, { useState } from 'react';
import { Box, Typography, List, ListItem, ListItemButton, ListItemText, Chip } from '@mui/material';
import UserNarrativeModal from './UserNarrativeModal';
import { generateNarrative } from '../../utils/narrativeGenerator';

function VulnerableList({ region, filters }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedNarrative, setSelectedNarrative] = useState('');

  const handleOpenModal = (user) => {
    const narrative = generateNarrative(user, region);
    setSelectedNarrative(narrative);
    setSelectedUser(user); // Pass the user object
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedNarrative('');
    setSelectedUser(null); // Clear selected user
  };

  if (!region || !region.users || region.users.length === 0) {
    return (
      <Box sx={{ p: 2, flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          {region ? `${region.name}에 취약계층 데이터가 없습니다.` : '지역을 선택해주세요.'}
        </Typography>
      </Box>
    );
  }

  const filteredUsers = region.users.filter(user => {
    if (!user) return false;
    
    // Income filter
    if (filters.income !== 'all') {
      if (filters.income === 'low' && user.income > 1500) return false;
      if (filters.income === 'medium' && (user.income <= 1500 || user.income > 3000)) return false;
      if (filters.income === 'high' && user.income <= 3000) return false;
    }

    // Family type filter
    if (filters.familyType !== 'all') {
      if (filters.familyType === '장애인' && !user.isDisabled) return false;
      if (filters.familyType === '다문화가구' && !user.isMulticultural) return false;
      if (filters.familyType === '1인가구' && user.familyType !== '1인가구') return false;
      if (filters.familyType === '2인가구' && user.familyType !== '2인가구') return false;
      if (filters.familyType === '3인가구' && user.familyType !== '3인가구') return false;
      if (filters.familyType === '4인가구' && user.familyType !== '4인가구') return false;
      if (filters.familyType === '5인가구이상' && user.familyType !== '5인가구이상') return false;
    }

    // Housing filter
    if (filters.housing !== 'all' && user.housingType !== filters.housing) {
      return false;
    }

    return true;
  });

  return (
    <>
      <Box sx={{ p: 2, flexGrow: 1, overflowY: 'auto' }}>
        <Typography variant="h6">{region.name} 취약계층 목록 ({filteredUsers.length}명)</Typography>
        {filteredUsers.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            필터 조건에 맞는 취약계층이 없습니다.
          </Typography>
        ) : (
          <List>
            {filteredUsers.map(user => (
              <ListItem key={user.id} disablePadding>
                <ListItemButton onClick={() => handleOpenModal(user)}>
                  <ListItemText
                    primary={`${user.name} (${user.age}세)`}
                    secondary={user.address}
                  />
                  <Chip 
                    label={`EVI: ${user.eviScore ? user.eviScore.toFixed(0) : '0'}`}
                    color={user.eviScore > 70 ? 'error' : user.eviScore > 40 ? 'warning' : 'success'}
                    size="small"
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </Box>
      <UserNarrativeModal open={modalOpen} handleClose={handleCloseModal} narrative={selectedNarrative} user={selectedUser} />
    </>
  );
}

export default VulnerableList;
