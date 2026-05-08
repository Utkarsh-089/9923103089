import {
  Box,
  CircularProgress,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';

const TYPE_COLORS = {
  Placement: 'success',
  Result: 'primary',
  Event: 'warning'
};

export default function NotificationTable({ data, onRowClick, loading }) {
  return (
    <TableContainer component={Paper} elevation={2} sx={{ minHeight: 320 }}>
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : data.length === 0 ? (
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography variant="subtitle1">No notifications available.</Typography>
        </Box>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>Message</TableCell>
              <TableCell>Timestamp</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Priority</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((notification) => (
              <TableRow
                key={notification.ID}
                hover
                sx={{ cursor: 'pointer', bgcolor: notification.viewed ? 'action.selected' : 'background.paper' }}
                onClick={() => onRowClick(notification.ID)}
              >
                <TableCell>
                  <Chip label={notification.Type} color={TYPE_COLORS[notification.Type] || 'default'} size="small" />
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontWeight: notification.viewed ? 'normal' : '700' }}>
                    {notification.Message}
                  </Typography>
                </TableCell>
                <TableCell>{notification.Timestamp}</TableCell>
                <TableCell>{notification.viewed ? 'Viewed' : 'New'}</TableCell>
                <TableCell align="right">
                  {typeof notification.score === 'number' ? notification.score.toFixed(1) : '--'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </TableContainer>
  );
}
