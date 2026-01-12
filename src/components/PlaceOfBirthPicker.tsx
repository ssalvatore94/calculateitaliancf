import React from 'react';
import { Box, TextField, Autocomplete, Typography } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Comune } from '../data/comuni';

interface PlaceOfBirthPickerProps {
    options: Comune[];
    value: Comune | null;
    onChange: (value: Comune | null) => void;
    error?: string;
}

const PlaceOfBirthPicker: React.FC<PlaceOfBirthPickerProps> = ({ options, value, onChange, error }) => {
    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <LocationOnIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                <Typography variant="body2" color="text.secondary">
                    Luogo di nascita (Comune o Stato estero)
                </Typography>
            </Box>
            <Autocomplete
                options={options}
                value={value}
                onChange={(_, val) => onChange(val)}
                getOptionLabel={(option) => `${option.nome} (${option.provincia})`}
                isOptionEqualToValue={(option, val) => option.codice === val.codice}
                filterOptions={(opts, { inputValue }) => {
                    const input = inputValue.toLowerCase();

                    // Filtro per testo e rimozione duplicati (stesso nome e provincia)
                    const seen = new Set();
                    return opts
                        .filter((opt) => {
                            const matches = opt.nome.toLowerCase().includes(input) ||
                                opt.provincia.toLowerCase().includes(input);
                            if (!matches) return false;

                            const key = `${opt.nome}-${opt.provincia}`.toLowerCase();
                            if (seen.has(key)) return false;
                            seen.add(key);
                            return true;
                        })
                        .slice(0, 50);
                }}
                renderOption={(props, option) => (
                    <Box component="li" {...props} key={option.codice + option.nome}>
                        <Box>
                            <Typography variant="body1">{option.nome}</Typography>
                            <Typography variant="caption" color="text.secondary">
                                {option.provincia === 'EE' ? 'Stato estero' : `(${option.provincia})`} - {option.codice}
                            </Typography>
                        </Box>
                    </Box>
                )}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder="Cerca comune o stato..."
                        error={!!error}
                        helperText={error}
                    />
                )}
                noOptionsText="Nessun risultato trovato"
                loadingText="Caricamento..."
            />
        </Box>
    );
};

export default PlaceOfBirthPicker;
