import { useState } from 'react'
import './App.css'
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import type { SelectChangeEvent } from '@mui/material/Select';
import { nakshatraList } from './Nakshatra';
import type { Nakshatra } from './Nakshatra';
import { Button, Paper, Container, Box, Stack, Typography, Card, CardContent, Chip, Alert } from '@mui/material';
import { calculateSaptashalakha, type SaptashalkhaResults } from './saptashalakha';
import { CheckCircle as CheckCircleIcon, Warning as WarningIcon } from '@mui/icons-material';

function App() {
  const [birthNakshatra, setBirthNakshatra] = useState<Nakshatra>();
  const [SunTransitNakshatra, setSunTransitNakshatra] = useState<Nakshatra>();
  const [results, setResults] = useState<SaptashalkhaResults | null>(null);

  const handleBirthNakshatraChange = (event: SelectChangeEvent<string>) => {
    setBirthNakshatra(event.target.value as Nakshatra);
  }

  const handleSunTransitNakshatraChange = (event: SelectChangeEvent<string>) => {
    setSunTransitNakshatra(event.target.value as Nakshatra);
  }

  const handleSubmit = () => {
    if (birthNakshatra && SunTransitNakshatra) {
      const calculatedResults = calculateSaptashalakha(birthNakshatra, SunTransitNakshatra);
      setResults(calculatedResults);
    }
  }

  return (
    <Box className="app-container">
      <Container maxWidth="md">
        <Stack spacing={4} sx={{ py: 6 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 1, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Saptashalka
            </Typography>
            <Typography variant="body1" sx={{ color: '#666', fontSize: '1rem' }}>
              Calculate Saptashala compatibility between birth and transit positions
            </Typography>
          </Box>

          {/* Form Section */}
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Stack spacing={3}>
              <FormControl fullWidth>
                <InputLabel id="birth-nakshatra-select-label">Birth Nakshatra</InputLabel>
                <Select
                  labelId="birth-nakshatra-select-label"
                  id="birth-nakshatra"
                  value={birthNakshatra || ''}
                  label="Birth Nakshatra"
                  onChange={handleBirthNakshatraChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.2)',
                      },
                      '&.Mui-focused': {
                        boxShadow: '0 4px 16px rgba(102, 126, 234, 0.3)',
                      }
                    }
                  }}
                >
                  <MenuItem value="">Select a nakshatra...</MenuItem>
                  {nakshatraList.map((ns) => (
                    <MenuItem key={ns} value={ns}>{ns}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel id="sun-transit-nakshatra-select-label">Sun Transit Nakshatra</InputLabel>
                <Select
                  labelId="sun-transit-nakshatra-select-label"
                  id="sun-transit-nakshatra"
                  value={SunTransitNakshatra || ''}
                  label="Sun Transit Nakshatra"
                  onChange={handleSunTransitNakshatraChange}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 2px 8px rgba(102, 126, 234, 0.2)',
                      },
                      '&.Mui-focused': {
                        boxShadow: '0 4px 16px rgba(102, 126, 234, 0.3)',
                      }
                    }
                  }}
                >
                  <MenuItem value="">Select a nakshatra...</MenuItem>
                  {nakshatraList.map((ns) => (
                    <MenuItem key={ns} value={ns}>{ns}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button 
                variant="contained" 
                size="large"
                onClick={() => {handleSubmit()}}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                  }
                }}
              >
                Calculate
              </Button>
            </Stack>
          </Paper>

          {/* Results Section */}
          {results && (
            <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>
              <Stack spacing={3}>
                {/* Compatibility Alert */}
                <Alert 
                  icon={results.isCompatible ? <CheckCircleIcon /> : <WarningIcon />}
                  severity={results.isCompatible ? "success" : "warning"}
                  sx={{ fontSize: '1rem', p: 2 }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {results.isCompatible ? "✓ Compatible" : "⚠ Conflict Detected"}
                  </Typography>
                  <Typography variant="body2">
                    {results.isCompatible 
                      ? "No conflicting nakshatras found. Saptashalaka is favorable." 
                      : `Found ${results.commonNakshatras.length} conflicting nakshatra(s). Please review carefully.`}
                  </Typography>
                </Alert>

                {/* Input Information */}
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <Card sx={{ background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%)', borderRadius: 2 }}>
                    <CardContent>
                      <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontWeight: 600 }}>
                        Birth Position
                      </Typography>
                      <Typography variant="h6" sx={{ mt: 1, fontWeight: 600, color: '#667eea' }}>
                        {birthNakshatra}
                      </Typography>
                    </CardContent>
                  </Card>
                  <Card sx={{ background: 'linear-gradient(135deg, rgba(118, 75, 162, 0.1) 0%, rgba(102, 126, 234, 0.05) 100%)', borderRadius: 2 }}>
                    <CardContent>
                      <Typography variant="caption" sx={{ color: '#999', textTransform: 'uppercase', fontWeight: 600 }}>
                        Transit Position
                      </Typography>
                      <Typography variant="h6" sx={{ mt: 1, fontWeight: 600, color: '#764ba2' }}>
                        {SunTransitNakshatra}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>

                {/* Related Nakshatras */}
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#333' }}>
                    Birth-Related Nakshatras
                  </Typography>
                  <Stack spacing={1.5}>
                    {Object.entries(results.janamSambandhitNakshatra).map(([key, value]) => (
                      <Box key={key} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#666' }}>
                          {key}
                        </Typography>
                        <Chip 
                          label={value} 
                          variant="outlined"
                          sx={{ fontWeight: 600, borderColor: '#667eea', color: '#667eea' }}
                        />
                      </Box>
                    ))}
                  </Stack>
                </Box>

                {/* Transit Connected Nakshatras */}
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#333' }}>
                    Transit-Connected Nakshatras
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                    {results.suryaSeVedhitNakshatras.map((ns) => (
                      <Chip 
                        key={ns}
                        label={ns}
                        sx={{ 
                          fontWeight: 500,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          mb: 1
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                {/* Common Nakshatras */}
                {results.commonNakshatras.length > 0 && (
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#d32f2f' }}>
                      ⚠️ Conflicting Nakshatras
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                      {results.commonNakshatras.map((ns) => (
                        <Chip 
                          key={ns}
                          label={ns}
                          sx={{ 
                            fontWeight: 600,
                            background: '#ffebee',
                            color: '#d32f2f',
                            border: '2px solid #d32f2f',
                            mb: 1
                          }}
                        />
                      ))}
                    </Stack>
                  </Box>
                )}
              </Stack>
            </Paper>
          )}

          {!results && (
            <Paper elevation={2} sx={{ p: 4, borderRadius: 3, background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)' }}>
              <Typography variant="h6" component="h2" sx={{ fontWeight: 600, mb: 2, color: '#333' }}>
                Results
              </Typography>
              <Typography variant="body2" sx={{ color: '#999' }}>
                Select both nakshatras and click "Calculate" to see the compatibility analysis
              </Typography>
            </Paper>
          )}
        </Stack>
      </Container>
    </Box>
  )
}

export default App
