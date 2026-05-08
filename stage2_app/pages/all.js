import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import NotificationTable from '../components/NotificationTable';
import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  Typography
} from '@mui/material';

const TYPE_OPTIONS = ['', 'Event', 'Result', 'Placement'];

export default function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [notificationType, setNotificationType] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [readIds, setReadIds] = useState(() => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(window.localStorage.getItem('readNotifications') || '[]');
  });

  const fetchNotifications = async () => {
    setLoading(true);
    setError('');

    const query = new URLSearchParams({
      limit: String(limit),
      page: String(page),
      notification_type: notificationType || ''
    });

    try {
      const response = await fetch(`/api/notifications?${query.toString()}`);
      if (!response.ok) {
        const payload = await response.text();
        throw new Error(payload || 'Unable to fetch notifications');
      }
      const payload = await response.json();
      setNotifications(payload.notifications || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [page, limit, notificationType]);

  const displayedNotifications = useMemo(
    () =>
      notifications.map((notification) => ({
        ...notification,
        viewed: readIds.includes(notification.ID)
      })),
    [notifications, readIds]
  );

  const markViewed = (id) => {
    const next = Array.from(new Set([...readIds, id]));
    setReadIds(next);
    window.localStorage.setItem('readNotifications', JSON.stringify(next));
  };

  return (
    <Layout title="All Notifications">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          All Notifications
        </Typography>
        <Typography sx={{ mb: 3, maxWidth: 760 }}>
          Filter notifications by type and page through the protected feed. Newly opened rows are marked as Viewed.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel id="notification-type-label">Notification Type</InputLabel>
            <Select
              labelId="notification-type-label"
              value={notificationType}
              label="Notification Type"
              onChange={(event) => {
                setNotificationType(event.target.value);
                setPage(1);
              }}
            >
              {TYPE_OPTIONS.map((type) => (
                <MenuItem key={type} value={type}>
                  {type || 'All Types'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel id="page-size-label">Page Size</InputLabel>
            <Select
              labelId="page-size-label"
              value={String(limit)}
              label="Page Size"
              onChange={(event) => {
                setLimit(Number(event.target.value));
                setPage(1);
              }}
            >
              {[5, 10, 15, 20].map((size) => (
                <MenuItem key={size} value={size}>
                  {size}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button variant="outlined" onClick={fetchNotifications}>
            Refresh
          </Button>
        </Stack>

        {error && <Alert severity="error">{error}</Alert>}

        <NotificationTable data={displayedNotifications} onRowClick={markViewed} loading={loading} />

        <Stack direction="row" justifyContent="center" sx={{ mt: 3 }}>
          <Pagination count={5} page={page} onChange={(_, value) => setPage(value)} color="primary" />
        </Stack>
      </Box>
    </Layout>
  );
}
