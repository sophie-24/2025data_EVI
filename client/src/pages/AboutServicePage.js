
import React from 'react';
import { Box, Typography, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';

function AboutServicePage() {
  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" gutterBottom>왜 이 서비스가 필요한가요?</Typography>
      <Paper elevation={3} sx={{ padding: 3, marginBottom: 3 }}>
        <Typography variant="h6" gutterBottom>에너지 취약계층, 숨겨진 사각지대</Typography>
        <Typography paragraph>
          기후 변화로 인한 폭염과 혹한은 이제 일상적인 재난이 되었고, 이는 특히 사회적 취약계층에게 더 큰 위협이 됩니다.
          기존의 복지 시스템은 주로 '소득'만을 기준으로 지원 대상을 선정하여, 실제로는 지원이 필요한 많은 분들이 사각지대에 놓이는 문제가 발생합니다.
          저희 서비스는 이러한 '숨겨진 취약계층'을 발굴하고, 지자체 공무원들이 더 효율적이고 선제적으로 복지 서비스를 제공할 수 있도록 돕기 위해 개발되었습니다.
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Typography variant="h6" gutterBottom>페르소나 예시: 기존 방식의 한계</Typography>
        <List>
          <ListItem>
            <ListItemText
              primary="1. 70대 소득 X, 자녀 부유: 전력 감당 가능"
              secondary="소득은 낮지만 자녀의 경제적 지원으로 냉난방 비용을 충분히 감당할 수 있는 어르신입니다. 기존 소득 기준으로는 지원 대상이지만, 실제로는 지원이 시급하지 않을 수 있습니다."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="2. 20대 소득 O, 생활비 부담으로 전력 포기"
              secondary="겉보기에는 소득이 있어 지원 대상에서 제외되지만, 높은 주거비, 학자금 대출 등으로 인해 실질적인 가처분 소득이 적어 냉난방을 포기하는 청년입니다. 이들은 '숨겨진' 에너지 빈약층입니다."
            />
          </ListItem>
          <ListItem>
            <ListItemText
              primary="3. 40대 사업자, 사업 실패로 인한 급격한 소득 감소"
              secondary="과거 소득 기준으로 보면 지원 대상이 아니지만, 최근 사업 실패로 인해 갑작스럽게 경제적 어려움에 처한 가장입니다. 카드 소비 내역 급감, 전력 사용량 감소 등의 징후를 통해 빠르게 위기를 감지하고 지원해야 합니다."
            />
          </ListItem>
        </List>
        <Typography paragraph sx={{ mt: 2 }}>
          이러한 복합적인 상황들을 기존의 단편적인 데이터로는 파악하기 어렵습니다. 저희 EVI 대시보드는 이러한 다차원적인 요인들을 분석하여 '진짜 지원이 필요한 계층'을 정확하게 찾아내고, 공무원들이 선제적으로 개입할 수 있는 근거를 제공합니다.
        </Typography>
      </Paper>
    </Box>
  );
}

export default AboutServicePage;
