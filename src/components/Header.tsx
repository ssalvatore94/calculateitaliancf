import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import { gradients } from '../theme/theme';

const Header: React.FC = () => {
    return (
        <Box
            sx={{
                textAlign: 'center',
                mb: { xs: 4, md: 6 },
                animation: 'fadeIn 0.8s ease-out',
            }}
        >
            <Box
                sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '24px',
                    background: gradients.primary,
                    mb: 3,
                    boxShadow: '0 20px 60px rgba(0, 92, 171, 0.2)',
                    animation: 'pulse 3s ease-in-out infinite',
                }}
            >
                <FingerprintIcon sx={{ fontSize: 40, color: 'white' }} />
            </Box>

            <Typography
                variant="h1"
                sx={{
                    fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3.5rem' },
                    fontWeight: 700,
                    mb: 2,
                    color: 'primary.main',
                    textTransform: 'lowercase', // As requested: "calcola il codice fiscale"
                }}
            >
                calcola il codice fiscale
            </Typography>

            <Typography
                variant="h5"
                color="text.secondary"
                sx={{
                    fontWeight: 400,
                    mb: 3,
                    maxWidth: 500,
                    mx: 'auto',
                    lineHeight: 1.6,
                }}
            >
                Generatore rapido conforme all'algoritmo ministeriale
            </Typography>

            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Chip
                    label="🇮🇹 Standard Italiano"
                    size="small"
                    sx={{
                        backgroundColor: 'rgba(0, 92, 171, 0.05)',
                        borderColor: 'rgba(0, 92, 171, 0.2)',
                        color: 'primary.main',
                    }}
                    variant="outlined"
                />
                <Chip
                    label="📁 Certificato"
                    size="small"
                    sx={{
                        backgroundColor: 'rgba(0, 140, 69, 0.05)',
                        borderColor: 'rgba(0, 140, 69, 0.2)',
                        color: 'secondary.main',
                    }}
                    variant="outlined"
                />
            </Box>
        </Box>
    );
};

export default Header;
