// src/components/EmployeeModal.jsx
import React, { useState, useEffect } from 'react';
import { Modal, Box, Typography, TextField, Button, MenuItem } from '@mui/material';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    maxHeight: '90vh',
    overflowY: 'auto',
};

const EmployeeModal = ({ open, handleClose, handleSubmit, employee }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        nro_documento: '',
        correo: '',
        cargo: '',
        edad: '',
        genero: 'Masculino',
        nro_contacto: '',
        estado: 'activo',
    });

    useEffect(() => {
        if (employee) {
            setFormData(employee);
        } else {
            setFormData({
                nombre: '', apellido: '', nro_documento: '', correo: '', cargo: '',
                edad: '', genero: 'Masculino', nro_contacto: '', estado: 'activo',
            });
        }
    }, [employee, open]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onFormSubmit = (e) => {
        e.preventDefault();
        handleSubmit(formData);
    };

    return (
        <Modal open={open} onClose={handleClose}>
            <Box sx={style} component="form" onSubmit={onFormSubmit}>
                <Typography variant="h6" component="h2">
                    {employee ? 'Editar Empleado' : 'Agregar Nuevo Empleado'}
                </Typography>
                <TextField margin="normal" fullWidth label="Nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
                <TextField margin="normal" fullWidth label="Apellido" name="apellido" value={formData.apellido} onChange={handleChange} required />
                <TextField margin="normal" fullWidth label="Nro. Documento" name="nro_documento" value={formData.nro_documento} onChange={handleChange} required />
                <TextField margin="normal" fullWidth label="Correo Electrónico" name="correo" type="email" value={formData.correo} onChange={handleChange} required />
                <TextField margin="normal" fullWidth label="Cargo" name="cargo" value={formData.cargo} onChange={handleChange} required />
                <TextField margin="normal" fullWidth label="Edad" name="edad" type="number" value={formData.edad} onChange={handleChange} required />
                <TextField margin="normal" fullWidth label="Nro. Contacto" name="nro_contacto" value={formData.nro_contacto} onChange={handleChange} required />
                <TextField margin="normal" fullWidth select label="Género" name="genero" value={formData.genero} onChange={handleChange}>
                    <MenuItem value="Masculino">Masculino</MenuItem>
                    <MenuItem value="Femenino">Femenino</MenuItem>
                    <MenuItem value="Otro">Otro</MenuItem>
                </TextField>
                <TextField margin="normal" fullWidth select label="Estado" name="estado" value={formData.estado} onChange={handleChange}>
                    <MenuItem value="activo">Activo</MenuItem>
                    <MenuItem value="retirado">Retirado</MenuItem>
                </TextField>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button onClick={handleClose} sx={{ mr: 1 }}>Cancelar</Button>
                    <Button type="submit" variant="contained">{employee ? 'Guardar Cambios' : 'Crear Empleado'}</Button>
                </Box>
            </Box>
        </Modal>
    );
};

export default EmployeeModal;