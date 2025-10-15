// src/components/ContractModal.jsx
import React from 'react';
import { Modal, Box, Typography, Button, List, ListItem, ListItemText, Divider } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DescriptionIcon from '@mui/icons-material/Description'; // Icono para Excel
import api from '../api/axios';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

const ContractModal = ({ open, handleClose, employee }) => {
    if (!employee) return null;

    const handleDownload = async (format) => {
        try {
            const response = await api.get(`/reports/employee/${employee._id}/${format}`, {
                responseType: 'blob', // ¡Importante para manejar la descarga de archivos!
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `reporte_contratos_${employee.nro_documento}.${format}`);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);

        } catch (error) {
            console.error(`Error al descargar el archivo ${format}`, error);
        }
    };


    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={style}>
                <Typography variant="h6" component="h2">
                    Contratos de: {employee.nombre} {employee.apellido}
                </Typography>
                <List sx={{ mt: 2, mb: 2 }}>
                    {employee.contratos && employee.contratos.length > 0 ? (
                        employee.contratos.map((contract, index) => (
                            <React.Fragment key={contract._id || index}>
                                <ListItem>
                                    <ListItemText
                                        primary={`Contrato #${index + 1}`}
                                        secondary={
                                            `Inicio: ${new Date(contract.fecha_inicio).toLocaleDateString()} - Fin: ${new Date(contract.fecha_fin).toLocaleDateString()} | Valor: $${contract.valor_contrato.toLocaleString('es-CO')}`
                                        }
                                    />
                                </ListItem>
                                <Divider />
                            </React.Fragment>
                        ))
                    ) : (
                        <Typography>Este empleado no tiene contratos registrados.</Typography>
                    )}
                </List>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box>
                        <Button variant="contained" startIcon={<PictureAsPdfIcon />} onClick={() => handleDownload('pdf')} sx={{ mr: 1, backgroundColor: '#D32F2F' }}>
                            Descargar PDF
                        </Button>
                        <Button variant="contained" startIcon={<DescriptionIcon />} onClick={() => handleDownload('xlsx')} sx={{ backgroundColor: '#2E7D32' }}>
                            Descargar XLSX
                        </Button>
                    </Box>
                    <Button onClick={handleClose}>Cerrar</Button>
                </Box>
            </Box>
        </Modal>
    );
};

export default ContractModal;