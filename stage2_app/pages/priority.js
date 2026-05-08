import { useEffect, useMemo, useState } from 'react';
import Layout from '../components/Layout';
import NotificationTable from '../components/NotificationTable';
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Slider,
  Stack,
  Typography
} from '@mui/material';

const TYPE_OPTIONS = ['', 'Event', 'Result', 'Placement'];
const PRIORITY_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function parseTimestamp(timestamp) {
  const parsed = Date.parse(timestamp);
  return Number.isNaN(parsed) ? null : parsed;
}

function scoreNotification(notification) {
  const typeWeight = PRIORITY_WEIGHTS[notification.Type] || 0.5;
  const timestamp = parseTimestamp(notification.Timestamp);
  const recencyBonus = timestamp ? Math.max(0, 3600 - (Date.now() - timestamp) / 1000) : 0;
  return typeWeight * 1000 + recencyBonus;
}

export default function PriorityInbox() {
  const [notifications, setNotifications] = useState([]);
  const [typeFilter, setTypeFilter] = useState('');
  const [topN, setTopN] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [readIds, setReadIds] = useState(() => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(window.localStorage.getItem('readNotifications') || '[]');
  });

  async function loadNotifications() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/notifications?limit=50&page=1');
      if (!response.ok) {
        const payload = await response.text();
        throw new Error(payload || 'Failed to load notifications');
      }
      const payload = await response.json();
      setNotifications(payload.notifications || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotifications();
  }, []);

  const filtered = useMemo(
    () => notifications.filter((item) => (typeFilter ? item.Type === typeFilter : true)),
    [notifications, typeFilter]
  );

  const scored = useMemo(
    () =>
      filtered
        .map((item) => ({
          ...item,
          viewed: readIds.includes(item.ID),
          score: scoreNotification(item)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, topN),
    [filtered, readIds, topN]
  );

  const markViewed = (id) => {
    const next = Array.from(new Set([...readIds, id]));
    setReadIds(next);
    window.localStorage.setItem('readNotifications', JSON.stringify(next));
  };

  return (
    <Layout title="Priority Inbox">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Priority Inbox
        </Typography>
        <Typography sx={{ mb: 3, maxWidth: 760 }}>
          Top notifications are ordered by importance and recency. Marked items are stored in the browser as viewed.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }} alignItems="center">
          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel id="priority-type-label">Notification Type</InputLabel>
            <Select
              labelId="priority-type-label"
              value={typeFilter}
              label="Notification Type"
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              {TYPE_OPTIONS.map((type) => (
                <MenuItem key={type} value={type}>
                  {type || 'All Types'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ width: 240 }}>
            <Typography gutterBottom>Top N Notifications</Typography>
            <Slider
              value={topN}
              min={5}
              max={20}
              step={1}
              marks
              valueLabelDisplay="auto"
              onChange={(_, value) => setTopN(Number(value))}
            />
          </Box>

          <Button variant="outlined" onClick={loadNotifications}>
            Refresh
          </Button>
        </Stack>

        {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}

        <NotificationTable data={scored} onRowClick={markViewed} loading={loading} />
      </Box>
    </Layout>
  );
}
