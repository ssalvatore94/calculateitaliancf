/**
 * Utility per il calcolo del Codice Fiscale Italiano
 * Implementa l'algoritmo ufficiale seguendo le tabelle di conversione ministeriali.
 */

// Tabella per la conversione dei caratteri in POSIZIONE DISPARI (1, 3, 5, 7, 9, 11, 13, 15)
const TABELLA_DISPARI: { [key: string]: number } = {
    '0': 1, '1': 0, '2': 5, '3': 7, '4': 9, '5': 13, '6': 15, '7': 17, '8': 19, '9': 21,
    'A': 1, 'B': 0, 'C': 5, 'D': 7, 'E': 9, 'F': 13, 'G': 15, 'H': 17, 'I': 19, 'J': 21,
    'K': 2, 'L': 4, 'M': 18, 'N': 20, 'O': 11, 'P': 3, 'Q': 6, 'R': 8, 'S': 12, 'T': 14,
    'U': 16, 'V': 10, 'W': 22, 'X': 25, 'Y': 24, 'Z': 23
};

// Tabella per la conversione dei caratteri in POSIZIONE PARI (2, 4, 6, 8, 10, 12, 14)
const TABELLA_PARI: { [key: string]: number } = {
    '0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
    'A': 0, 'B': 1, 'C': 2, 'D': 3, 'E': 4, 'F': 5, 'G': 6, 'H': 7, 'I': 8, 'J': 9,
    'K': 10, 'L': 11, 'M': 12, 'N': 13, 'O': 14, 'P': 15, 'Q': 16, 'R': 17, 'S': 18, 'T': 19,
    'U': 20, 'V': 21, 'W': 22, 'X': 23, 'Y': 24, 'Z': 25
};

const MESI_CF: { [key: number]: string } = {
    1: 'A', 2: 'B', 3: 'C', 4: 'D', 5: 'E', 6: 'H',
    7: 'L', 8: 'M', 9: 'P', 10: 'R', 11: 'S', 12: 'T'
};

const CARATTERE_CONTROLLO_ALF = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const VOCALI = 'AEIOU';

function estraiConsonanti(str: string): string {
    return str.toUpperCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^A-Z]/g, '')
        .split('')
        .filter(c => !VOCALI.includes(c))
        .join('');
}

function estraiVocali(str: string): string {
    return str.toUpperCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^A-Z]/g, '')
        .split('')
        .filter(c => VOCALI.includes(c))
        .join('');
}

export function calcolaCodiceCognome(cognome: string): string {
    const c = estraiConsonanti(cognome);
    const v = estraiVocali(cognome);
    const res = (c + v + 'XXX').substring(0, 3);
    return res.toUpperCase();
}

export function calcolaCodiceNome(nome: string): string {
    const c = estraiConsonanti(nome);
    const v = estraiVocali(nome);
    let res = '';

    if (c.length >= 4) {
        // Regola specifica per il nome: se ci sono 4 o più consonanti, si usano la 1ª, la 3ª e la 4ª
        res = c[0] + c[2] + c[3];
    } else {
        // Altrimenti si usano le prime consonanti disponibili, poi le vocali
        res = (c + v + 'XXX').substring(0, 3);
    }
    return res.toUpperCase();
}

export function calcolaCodiceDataSesso(data: Date, sesso: 'M' | 'F'): string {
    const anno = data.getFullYear().toString().slice(-2);
    const mese = MESI_CF[data.getMonth() + 1];
    let giorno = data.getDate();
    if (sesso === 'F') giorno += 40;
    const giornoStr = giorno.toString().padStart(2, '0');
    return anno + mese + giornoStr;
}

/**
 * Calcola l'ultima lettera del codice fiscale (Carattere di Controllo)
 * @param codice15 La stringa dei primi 15 caratteri
 */
export function calcolaCarattereControllo(codice15: string): string {
    let somma = 0;
    const str = codice15.toUpperCase();

    for (let i = 0; i < 15; i++) {
        const char = str[i];
        const posizione = i + 1; // 1-based index per chiarezza con le istruzioni

        if (posizione % 2 !== 0) {
            // Posizione Dispari (1, 3, 5...)
            somma += TABELLA_DISPARI[char];
        } else {
            // Posizione Pari (2, 4, 6...)
            somma += TABELLA_PARI[char];
        }
    }

    const resto = somma % 26;
    return CARATTERE_CONTROLLO_ALF[resto];
}

export interface DatiPersona {
    cognome: string;
    nome: string;
    dataNascita: Date;
    sesso: 'M' | 'F';
    codiceCatastale: string;
}

export function calcolaCodiceFiscale(dati: DatiPersona): string {
    const cf11 = calcolaCodiceCognome(dati.cognome) +
        calcolaCodiceNome(dati.nome) +
        calcolaCodiceDataSesso(dati.dataNascita, dati.sesso);
    const cf15 = cf11 + dati.codiceCatastale.toUpperCase();
    const controllo = calcolaCarattereControllo(cf15);
    return cf15 + controllo;
}
