import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer: React.FC = () => {
    return (
        <Box
            sx={{
                textAlign: 'center',
                mt: 4,
                pt: 4,
                borderTop: '1px solid rgba(0, 0, 0, 0.05)',
            }}
        >
            <Typography variant="body2" color="text.secondary">
                Calcolo basato sull'algoritmo ufficiale dell'Agenzia delle Entrate
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                I dati inseriti non vengono memorizzati né trasmessi a terze parti
            </Typography>
        </Box>
    );
};

export default Footer;
