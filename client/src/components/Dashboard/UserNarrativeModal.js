import React from 'react';
import { Modal, Box, Typography, Paper } from '@mui/material';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600, // Increased width to accommodate chart
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function UserNarrativeModal({ open, handleClose, narrative, user }) {
  const chartData = {
    labels: ['Z1 (에너지 박탈)', 'Z2 (경제적 제약)', 'Z3 (사회적 취약성)', 'Z4 (사회적 고립)'],
    datasets: [
      {
        label: 'Z-Scores',
        data: user ? [user.zScores.z1, user.zScores.z2, user.zScores.z3, user.zScores.z4] : [0, 0, 0, 0],
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: {
          display: false,
        },
        suggestedMin: 0,
        suggestedMax: 100,
        pointLabels: {
          font: {
            size: 12,
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.r !== null) {
              label += context.parsed.r.toFixed(2);
            }
            return label;
          }
        }
      }
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="narrative-modal-title"
    >
      <Box sx={style}>
        <Typography id="narrative-modal-title" variant="h6" component="h2">
          사용자 상세 정보
        </Typography>
        <Paper variant="outlined" sx={{ p: 2, mt: 2, backgroundColor: '#f5f5f5' }}>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {narrative}
          </Typography>
        </Paper>
        {user && user.zScores && (
          <Box sx={{ mt: 3, height: 300 }}>
            <Typography variant="h6" component="h3" gutterBottom>Z-Scores 분석</Typography>
            <Radar data={chartData} options={chartOptions} />
          </Box>
        )}
      </Box>
    </Modal>
  );
}

export default UserNarrativeModal;