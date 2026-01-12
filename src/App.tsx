import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, Container } from '@mui/material';
import theme from './theme/theme';
import Header from './components/Header';
import Footer from './components/Footer';
import CodiceFiscaleForm from './components/CodiceFiscaleForm';

const App: React.FC = () => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: '-50%',
                        left: '-50%',
                        width: '200%',
                        height: '200%',
                        background: 'radial-gradient(circle at 30% 20%, rgba(0, 92, 171, 0.05) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(0, 140, 69, 0.05) 0%, transparent 50%)',
                        pointerEvents: 'none',
                        zIndex: 0,
                    },
                }}
            >
                <Container
                    maxWidth="md"
                    sx={{
                        py: { xs: 4, md: 8 },
                        position: 'relative',
                        zIndex: 1,
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <Header />

                    <Box
                        sx={{
                            background: '#FFFFFF',
                            borderRadius: 4,
                            border: '1px solid rgba(0, 0, 0, 0.05)',
                            p: { xs: 3, md: 5 },
                            boxShadow: '0 20px 80px rgba(0, 0, 0, 0.05)',
                            animation: 'slideUp 0.8s ease-out',
                            flex: 1,
                        }}
                    >
                        <CodiceFiscaleForm />
                    </Box>

                    <Footer />
                </Container>
            </Box>
        </ThemeProvider>
    );
};

export default App;
