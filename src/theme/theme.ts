import { createTheme } from '@mui/material/styles';

// Palette di colori moderna e premium
const colors = {
    primary: {
        main: '#005CAB', // Blu istituzionale italiano
        light: '#337CBB',
        dark: '#004077',
        contrastText: '#FFFFFF',
    },
    secondary: {
        main: '#008C45', // Verde bandiera
        light: '#33A36A',
        dark: '#006230',
        contrastText: '#FFFFFF',
    },
    background: {
        default: '#F8FAFC', // Chiaro
        paper: '#FFFFFF',
    },
    text: {
        primary: '#1E293B',
        secondary: '#64748B',
    },
    success: {
        main: '#10B981',
        light: '#34D399',
        dark: '#059669',
    },
    error: {
        main: '#EF4444',
        light: '#F87171',
        dark: '#DC2626',
    },
    warning: {
        main: '#F59E0B',
        light: '#FBBF24',
        dark: '#D97706',
    },
    info: {
        main: '#3B82F6',
        light: '#60A5FA',
        dark: '#2563EB',
    },
    divider: 'rgba(0, 0, 0, 0.12)',
};

// Gradienti premium ispirati alla tessera sanitaria/codice fiscale
export const gradients = {
    primary: 'linear-gradient(135deg, #005CAB 0%, #008C45 100%)',
    secondary: 'linear-gradient(135deg, #008C45 0%, #005CAB 100%)',
    card: 'linear-gradient(110deg, #E0F2FE 0%, #F1F5F9 50%, #DCFCE7 100%)',
    header: 'linear-gradient(90deg, #005CAB 0%, #0076D6 100%)',
    glass: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.4) 100%)',
};

// Glassmorphism
export const glass = {
    background: 'rgba(30, 41, 59, 0.7)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
};

const theme = createTheme({
    palette: {
        mode: 'light',
        ...colors,
    },
    typography: {
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        h1: {
            fontSize: '3.5rem',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
        },
        h2: {
            fontSize: '2.5rem',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
        },
        h3: {
            fontSize: '2rem',
            fontWeight: 600,
            letterSpacing: '-0.01em',
            lineHeight: 1.4,
        },
        h4: {
            fontSize: '1.5rem',
            fontWeight: 600,
            lineHeight: 1.4,
        },
        h5: {
            fontSize: '1.25rem',
            fontWeight: 500,
            lineHeight: 1.5,
        },
        h6: {
            fontSize: '1rem',
            fontWeight: 500,
            lineHeight: 1.5,
        },
        body1: {
            fontSize: '1rem',
            lineHeight: 1.6,
        },
        body2: {
            fontSize: '0.875rem',
            lineHeight: 1.6,
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
            letterSpacing: '0.02em',
        },
    },
    shape: {
        borderRadius: 4,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundImage: 'linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)',
                    backgroundAttachment: 'fixed',
                    minHeight: '100vh',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    padding: '12px 24px',
                    fontSize: '1rem',
                    boxShadow: 'none',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 10px 40px rgba(0, 92, 171, 0.2)',
                    },
                },
                contained: {
                    background: gradients.primary,
                    '&:hover': {
                        background: gradients.primary,
                    },
                },
                outlined: {
                    borderWidth: '2px',
                    '&:hover': {
                        borderWidth: '2px',
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 4,
                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                        backdropFilter: 'blur(10px)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 1)',
                        },
                        '&.Mui-focused': {
                            backgroundColor: 'rgba(255, 255, 255, 1)',
                            boxShadow: '0 0 0 3px rgba(0, 92, 171, 0.1)',
                        },
                        '& fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.1)',
                            borderWidth: '1px',
                        },
                        '&:hover fieldset': {
                            borderColor: 'rgba(0, 92, 171, 0.5)',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#005CAB',
                            borderWidth: '2px',
                        },
                    },
                    '& .MuiInputLabel-root': {
                        color: '#94A3B8',
                        '&.Mui-focused': {
                            color: '#005CAB',
                        },
                    },
                },
            },
        },
        MuiAutocomplete: {
            styleOverrides: {
                paper: {
                    borderRadius: 4,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
                },
                option: {
                    transition: 'background-color 0.2s ease',
                    '&:hover': {
                        backgroundColor: 'rgba(0, 92, 171, 0.1)',
                    },
                    '&[aria-selected="true"]': {
                        backgroundColor: 'rgba(0, 92, 171, 0.2) !important',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
                elevation1: {
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 20,
                    background: '#FFFFFF',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)',
                },
            },
        },
        MuiToggleButton: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    padding: '12px 24px',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    color: '#94A3B8',
                    transition: 'all 0.3s ease',
                    '&.Mui-selected': {
                        background: gradients.primary,
                        color: '#FFFFFF',
                        border: '1px solid transparent',
                        '&:hover': {
                            background: gradients.primary,
                        },
                    },
                    '&:hover': {
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 500,
                },
            },
        },
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    backgroundColor: 'rgba(30, 41, 59, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: 8,
                    fontSize: '0.875rem',
                    padding: '8px 16px',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                },
            },
        },
    },
});

export default theme;
