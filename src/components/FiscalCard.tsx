import React from 'react';
import { Box, Paper, Typography, Tooltip, IconButton } from '@mui/material';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import CalculateIcon from '@mui/icons-material/Calculate';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface FiscalCardProps {
    cognome: string;
    nome: string;
    dataNascita: Date | null;
    luogoNascita: { nome: string; provincia: string } | null;
    codiceFiscale: string;
    copied: boolean;
    onCopy: () => void;
}

const FiscalCard: React.FC<FiscalCardProps> = ({
    cognome,
    nome,
    dataNascita,
    luogoNascita,
    codiceFiscale,
    copied,
    onCopy,
}) => {
    return (
        <Box sx={{ mt: 4, perspective: '1000px' }}>
            <Paper
                elevation={10}
                sx={{
                    width: '100%',
                    maxWidth: 450,
                    height: 280,
                    mx: 'auto',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    background: 'linear-gradient(110deg, #E0F2FE 0%, #FFFFFF 40%, #D1FAE5 100%)',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                        transform: 'rotateX(5deg) rotateY(-5deg)',
                    },
                }}
            >
                {/* Header della tessera */}
                <Box
                    sx={{
                        background: 'linear-gradient(90deg, #005CAB 0%, #0076D6 100%)',
                        height: 45,
                        display: 'flex',
                        alignItems: 'center',
                        px: 2,
                        justifyContent: 'space-between',
                        borderBottom: '2px solid #004077',
                    }}
                >
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 800, fontSize: '0.65rem' }}>
                        REPUBBLICA ITALIANA
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 800, fontSize: '0.65rem' }}>
                        AGENZIA DELLE ENTRATE
                    </Typography>
                </Box>

                {/* Corpo della tessera */}
                <Box sx={{ p: 2, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box>
                            <Typography variant="caption" color="primary" sx={{ display: 'block', fontSize: '0.6rem', fontWeight: 700 }}>
                                COGNOME / SURNAME
                            </Typography>
                            <Typography variant="body1" sx={{ fontWeight: 600, textTransform: 'uppercase', mt: -0.5 }}>
                                {cognome || 'ROSSI'}
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                width: 50,
                                height: 50,
                                borderRadius: 1,
                                background: 'rgba(0, 0, 0, 0.03)',
                                border: '1px dashed rgba(0, 0, 0, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <FingerprintIcon sx={{ fontSize: 30, color: 'rgba(0,0,0,0.1)' }} />
                        </Box>
                    </Box>

                    <Box>
                        <Typography variant="caption" color="primary" sx={{ display: 'block', fontSize: '0.6rem', fontWeight: 700 }}>
                            NOME / NAME
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, textTransform: 'uppercase', mt: -0.5 }}>
                            {nome || 'MARIO'}
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 4 }}>
                        <Box>
                            <Typography variant="caption" color="primary" sx={{ display: 'block', fontSize: '0.6rem', fontWeight: 700 }}>
                                LUOGO DI NASCITA / PLACE OF BIRTH
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'uppercase', mt: -0.5 }}>
                                {luogoNascita ? `${luogoNascita.nome} (${luogoNascita.provincia})` : 'ROMA (RM)'}
                            </Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" color="primary" sx={{ display: 'block', fontSize: '0.6rem', fontWeight: 700 }}>
                                DATA DI NASCITA / DATE OF BIRTH
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600, mt: -0.5 }}>
                                {dataNascita?.toLocaleDateString('it-IT') || '01/01/1990'}
                            </Typography>
                        </Box>
                    </Box>

                    {/* Codice Fiscale Grande */}
                    <Box
                        sx={{
                            mt: 'auto',
                            mb: 1,
                            p: 1.5,
                            backgroundColor: 'white',
                            borderRadius: '4px',
                            border: '2px solid #005CAB',
                            display: 'flex',
                            flexDirection: { xs: 'column', sm: 'row' }, // Bottone sopra su mobile
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: { xs: 1, sm: 2 },
                            position: 'relative',
                            boxShadow: '0 4px 12px rgba(0, 92, 171, 0.1)',
                        }}
                    >
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                letterSpacing: '0.15em',
                                fontFamily: 'monospace',
                                color: '#005CAB',
                                fontSize: { xs: '1rem', sm: '1.25rem', md: '1.5rem' }, // Scalabile
                                textAlign: 'center',
                                width: '100%',
                            }}
                        >
                            {codiceFiscale}
                        </Typography>

                        <Tooltip title={copied ? 'Copiato!' : 'Copia'}>
                            <IconButton
                                size="small"
                                onClick={onCopy}
                                sx={{
                                    color: copied ? 'success.main' : 'primary.main',
                                    alignSelf: { xs: 'flex-end', sm: 'center' }, // In alto a destra su mobile
                                    position: { xs: 'absolute', sm: 'static' },
                                    top: { xs: -10, sm: 'auto' },
                                    right: { xs: 0, sm: 'auto' },
                                    backgroundColor: { xs: 'white', sm: 'transparent' },
                                    boxShadow: { xs: '0 2px 8px rgba(0,0,0,0.1)', sm: 'none' },
                                    '&:hover': { backgroundColor: { xs: '#f8f8f8', sm: 'rgba(0,0,0,0.04)' } },
                                }}
                            >
                                {copied ? <CheckCircleIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Box>

                {/* Background decoration */}
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: -30,
                        right: -20,
                        opacity: 0.03,
                        transform: 'scale(2) rotate(-15deg)',
                        pointerEvents: 'none',
                    }}
                >
                    <CalculateIcon sx={{ fontSize: 200 }} />
                </Box>
            </Paper>
        </Box>
    );
};

export default FiscalCard;
