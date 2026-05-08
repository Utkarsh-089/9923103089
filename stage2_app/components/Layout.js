import Head from 'next/head';
import Link from 'next/link';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';

export default function Layout({ title, children }) {
  return (
    <>
      <Head>
        <title>{title} | Notification App</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>
      <AppBar position="static" color="primary" elevation={3}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <Box>
            <Typography variant="h6">Notification System</Typography>
            <Typography variant="caption">Responsive priority inbox and notification feed</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: { xs: 1, sm: 0 } }}>
            <Button component={Link} href="/" color="inherit">
              Dashboard
            </Button>
            <Button component={Link} href="/all" color="inherit">
              All Notifications
            </Button>
            <Button component={Link} href="/priority" color="inherit">
              Priority Inbox
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        {children}
      </Container>
    </>
  );
}
