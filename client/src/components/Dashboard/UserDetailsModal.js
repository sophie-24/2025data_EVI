
import React from 'react';
import { Modal, Box, Typography, List, ListItem, ListItemText, Divider } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  maxHeight: '80vh',
  overflowY: 'auto',
};

function UserDetailsModal({ open, handleClose, users }) {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Typography id="modal-modal-title" variant="h6" component="h2">
          고위험군 상세 정보
        </Typography>
        <List>
          {users.map(user => (
            <React.Fragment key={user.id}>
              <ListItem alignItems="flex-start">
                <ListItemText
                  primary={`${user.name} (${user.age}세)`}
                  secondary={
                    <>
                      <Typography component="span" variant="body2" color="text.primary">
                        주소: {user.address}
                      </Typography>
                      <br />
                      <Typography component="span">기초수급자: {user.isBasicLivelihoodRecipient ? '예' : '아니오'}</Typography><br />
                      <Typography component="span">냉난방 설비: {user.heatingCoolingQuality}</Typography><br />
                      <Typography component="span">에너지 사용패턴: {user.energyUsagePattern}</Typography><br />
                      <Typography component="span">신축/단열양호: {user.isNewApartmentGoodInsulation ? '예' : '아니오'}</Typography><br />
                      <Typography component="span">장애인: {user.isDisabled ? '예' : '아니오'}</Typography><br />
                      <Typography component="span">복지센터 접근 어려움: {user.hasWelfareCenterAccessDifficulty ? '예' : '아니오'}</Typography><br />
                      <Typography component="span">디지털 소외계층: {user.isDigitallyMarginalized ? '예' : '아니오'}</Typography><br />
                      <Typography component="span">바우처 사용 이력 없음: {!user.hasVoucher || user.voucherUtilizationRate === 0 ? '예' : '아니오'}</Typography><br />
                      <Typography component="span">전기/수도요금 체납: {user.utilityBillDelinquency}</Typography><br />
                      <Typography component="span">금융 연체: {user.hasFinancialArrears ? '예' : '아니오'}</Typography>
                    </>
                  }
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </Box>
    </Modal>
  );
}

export default UserDetailsModal;
