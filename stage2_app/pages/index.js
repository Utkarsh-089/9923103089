import Link from 'next/link';
import Layout from '../components/Layout';
import { Box, Button, Card, CardContent, Grid, Typography } from '@mui/material';

export default function Home() {
  return (
    <Layout title="Campus Notifications Dashboard">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Campus Notifications Dashboard
        </Typography>
        <Typography sx={{ mb: 3, maxWidth: 760 }}>
          Use the responsive notification interface to view all notifications and prioritize the newest, most important items first.
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card elevation={2}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  All Notifications
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  Browse notifications from the protected API with type filtering and pagination.
                </Typography>
                <Button component={Link} href="/all" variant="contained">
                  Open All Notifications
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card elevation={2}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Priority Inbox
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  See top notifications ranked by importance and recency, with new items highlighted clearly.
                </Typography>
                <Button component={Link} href="/priority" variant="contained">
                  Open Priority Inbox
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
}
