import React, { useState, useMemo } from 'react';
import { Box, TextField, Button, Fade, CircularProgress } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { it } from 'date-fns/locale';
import PersonIcon from '@mui/icons-material/Person';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CalculateIcon from '@mui/icons-material/Calculate';

import { tutteLuoghi, Comune } from '../data/comuni';
import { calcolaCodiceFiscale, DatiPersona } from '../utils/codiceFiscale';
import GenderSelector from './GenderSelector';
import PlaceOfBirthPicker from './PlaceOfBirthPicker';
import FiscalCard from './FiscalCard';

interface FormErrors {
    cognome?: string;
    nome?: string;
    dataNascita?: string;
    luogoNascita?: string;
}

const CodiceFiscaleForm: React.FC = () => {
    const [cognome, setCognome] = useState('');
    const [nome, setNome] = useState('');
    const [dataNascita, setDataNascita] = useState<Date | null>(null);
    const [sesso, setSesso] = useState<'M' | 'F'>('M');
    const [luogoNascita, setLuogoNascita] = useState<Comune | null>(null);

    const [codiceFiscale, setCodiceFiscale] = useState('');
    const [copied, setCopied] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isCalculating, setIsCalculating] = useState(false);
    const [showResult, setShowResult] = useState(false);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        if (!cognome.trim()) newErrors.cognome = 'Inserisci il cognome';
        if (!nome.trim()) newErrors.nome = 'Inserisci il nome';
        if (!dataNascita) newErrors.dataNascita = 'Seleziona la data di nascita';
        if (!luogoNascita) newErrors.luogoNascita = 'Seleziona il luogo di nascita';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCalcola = async () => {
        if (!validateForm()) return;
        setIsCalculating(true);
        setShowResult(false);
        await new Promise(resolve => setTimeout(resolve, 500));
        const dati: DatiPersona = {
            cognome: cognome.trim(),
            nome: nome.trim(),
            dataNascita: dataNascita!,
            sesso,
            codiceCatastale: luogoNascita!.codice,
        };
        setCodiceFiscale(calcolaCodiceFiscale(dati));
        setIsCalculating(false);
        setShowResult(true);
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(codiceFiscale);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleReset = () => {
        setCognome(''); setNome(''); setDataNascita(null);
        setSesso('M'); setLuogoNascita(null); setCodiceFiscale('');
        setErrors({}); setShowResult(false);
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={it}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                    <TextField
                        label="Cognome" fullWidth value={cognome}
                        onChange={(e) => setCognome(e.target.value.toUpperCase())}
                        error={!!errors.cognome} helperText={errors.cognome}
                        slotProps={{ input: { startAdornment: <PersonIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                    />
                    <TextField
                        label="Nome" fullWidth value={nome}
                        onChange={(e) => setNome(e.target.value.toUpperCase())}
                        error={!!errors.nome} helperText={errors.nome}
                        slotProps={{ input: { startAdornment: <PersonIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                    />
                </Box>

                <GenderSelector value={sesso} onChange={setSesso} />

                <DatePicker
                    label="Data di nascita" value={dataNascita}
                    onChange={setDataNascita}
                    minDate={new Date(1900, 0, 1)}
                    maxDate={new Date()}
                    format="dd/MM/yyyy"
                    slotProps={{
                        textField: {
                            fullWidth: true,
                            error: !!errors.dataNascita,
                            helperText: errors.dataNascita || "Data tra il 01/01/1900 e oggi"
                        }
                    }}
                />

                <PlaceOfBirthPicker
                    options={tutteLuoghi} value={luogoNascita}
                    onChange={setLuogoNascita} error={errors.luogoNascita}
                />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                    <Button
                        variant="contained" size="large" fullWidth onClick={handleCalcola}
                        disabled={isCalculating}
                        startIcon={isCalculating ? <CircularProgress size={20} color="inherit" /> : <CalculateIcon />}
                    >
                        <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                            Calcola il Codice Fiscale
                        </Box>
                        <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                            Calcola CF
                        </Box>
                    </Button>

                    {codiceFiscale && (
                        <Fade in>
                            <Button
                                variant="outlined"
                                size="large"
                                fullWidth
                                onClick={handleReset}
                                sx={{ borderColor: 'rgba(0,0,0,0.1)', color: 'text.secondary' }}
                            >
                                Reset / Nuovo Calcolo
                            </Button>
                        </Fade>
                    )}
                </Box>

                {showResult && (
                    <FiscalCard
                        cognome={cognome} nome={nome} dataNascita={dataNascita}
                        luogoNascita={luogoNascita} codiceFiscale={codiceFiscale}
                        copied={copied} onCopy={handleCopy}
                    />
                )}
            </Box>
        </LocalizationProvider>
    );
};

export default CodiceFiscaleForm;
