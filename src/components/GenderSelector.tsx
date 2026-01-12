import React from 'react';
import { Box, Typography, ToggleButtonGroup, ToggleButton } from '@mui/material';
import WcIcon from '@mui/icons-material/Wc';

interface GenderSelectorProps {
    value: 'M' | 'F';
    onChange: (value: 'M' | 'F') => void;
}

const GenderSelector: React.FC<GenderSelectorProps> = ({ value, onChange }) => {
    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <WcIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary">
                    Sesso
                </Typography>
            </Box>
            <ToggleButtonGroup
                value={value}
                exclusive
                onChange={(_, val) => val && onChange(val)}
                sx={{ width: '100%', display: 'flex' }}
            >
                <ToggleButton value="M" sx={{ flex: 1, py: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6">👨</Typography>
                        <Typography fontWeight={500}>Maschio</Typography>
                    </Box>
                </ToggleButton>
                <ToggleButton value="F" sx={{ flex: 1, py: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="h6">👩</Typography>
                        <Typography fontWeight={500}>Femmina</Typography>
                    </Box>
                </ToggleButton>
            </ToggleButtonGroup>
        </Box>
    );
};

export default GenderSelector;
