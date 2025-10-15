// src/pages/DashboardPage.jsx
import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import api from '../api/axios';
import EmployeeModal from '../components/EmployeeModal.jsx'; // <-- 1. IMPORTAR MODAL
import {
    Container, Typography, Box, Button, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Paper, IconButton, TextField, InputAdornment
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import ContractModal from '../components/ContractModal.jsx'; // <-- IMPORTAR MODAL DE CONTRATOS
import ArticleIcon from '@mui/icons-material/Article'; // Icono para contratos



const DashboardPage = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState(''); // <-- 1. ESTADO PARA LA BÚSQUEDA
    const [isContractModalOpen, setIsContractModalOpen] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);


    // --- 2. ESTADOS PARA EL MODAL ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);

    // --- 2. FUNCIÓN PARA MANEJAR LA BÚSQUEDA ---
    const handleSearch = async () => {
        if (!searchQuery.trim()) {
            fetchEmployees(); // Si la búsqueda está vacía, cargar todos los empleados
            return;
        }
        try {
            setLoading(true);
            const response = await api.get(`/employees/search?q=${searchQuery}`);
            setEmployees(response.data);
        } catch (err) {
            setEmployees([]); // Limpiar la tabla si no hay resultados
            setError('No se encontraron empleados con ese criterio.');
        } finally {
            setLoading(false);
        }
    };

    const fetchEmployees = async () => {
        try {
            setLoading(true);
            const response = await api.get('/employees');
            setEmployees(response.data);
        } catch (err) {
            setError('Error al cargar los empleados.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // --- 3. LÓGICA DE MANEJO DEL MODAL ---
    const handleOpenModal = (employee = null) => {
        setEditingEmployee(employee);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingEmployee(null);
    };

    const handleSubmit = async (employeeData) => {
        try {
            if (editingEmployee) {
                // Actualizar empleado
                await api.put(`/employees/${editingEmployee._id}`, employeeData);
            } else {
                // Crear nuevo empleado
                await api.post('/employees', employeeData);
            }
            fetchEmployees(); // Recargar la lista de empleados
            handleCloseModal();
        } catch (err) {
            console.error('Error al guardar el empleado:', err);
            setError('No se pudo guardar el empleado.');
        }
    };

    const handleDelete = async (employeeId) => {
        if (window.confirm('¿Está seguro de que desea eliminar a este empleado?')) {
            try {
                await api.delete(`/employees/${employeeId}`);
                fetchEmployees(); // Recargar la lista
            } catch (err) {
                console.error('Error al eliminar el empleado:', err);
                setError('No se pudo eliminar el empleado.');
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleOpenContractModal = (employee) => {
        setSelectedEmployee(employee);
        setIsContractModalOpen(true);
    };

    const handleCloseContractModal = () => {
        setIsContractModalOpen(false);
        setSelectedEmployee(null);
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1">Dashboard de Empleados</Typography>
                <Box>
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenModal()} sx={{ mr: 2 }}>
                        Agregar Empleado
                    </Button>
                    <Button variant="outlined" color="error" onClick={handleLogout}>Cerrar Sesión</Button>
                </Box>
            </Box>

            {/* --- 3. AÑADIR CAMPO DE BÚSQUEDA --- */}
            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                <TextField
                    label="Buscar por Nombre, Apellido o Documento"
                    variant="outlined"
                    fullWidth
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <IconButton onClick={handleSearch}>
                                    <SearchIcon />
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />
            </Box>

            {/* ... (resto del JSX: TableContainer, etc.) ... */}
            {/* --- 4. MODIFICAR BOTONES DE ACCIONES --- */}
            {/* <TableCell>*/}
                {/* ...<IconButton onClick={() => handleOpenModal(employee)} color="primary" title="Editar Empleado"><EditIcon /></IconButton>... */}
                {/* ...<IconButton onClick={() => handleDelete(employee._id)} color="error" title="Eliminar Empleado"><DeleteIcon /></IconButton>... */}
                {/* Aquí añadiremos el botón para ver contratos */}
                {/* --- BOTÓN PARA VER CONTRATOS --- */}
                {/* ...<IconButton onClick={() => handleOpenContractModal(employee)} color="secondary" title="Ver Contratos"><ArticleIcon /></IconButton>... */}
            {/*</TableCell>*/}
            {/* ... (resto del JSX) ... */}

            {/* --- 4. RENDERIZAR TABLA CON BOTONES --- */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Nombre Completo</TableCell>
                            <TableCell>Documento</TableCell>
                            <TableCell>Cargo</TableCell>
                            <TableCell>Estado</TableCell>
                            <TableCell>Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell colSpan={5} align="center">Cargando...</TableCell></TableRow>
                        ) : (
                            employees.map((employee) => (
                                <TableRow key={employee._id}>
                                    <TableCell>{`${employee.nombre} ${employee.apellido}`}</TableCell>
                                    <TableCell>{employee.nro_documento}</TableCell>
                                    <TableCell>{employee.cargo}</TableCell>
                                    <TableCell>{employee.estado}</TableCell>
                                    <TableCell>
                                        <IconButton onClick={() => handleOpenModal(employee)} color="primary"><EditIcon /></IconButton>
                                        <IconButton onClick={() => handleDelete(employee._id)} color="error"><DeleteIcon /></IconButton>
                                        {/* --- BOTÓN PARA VER CONTRATOS --- */}
                                        <IconButton onClick={() => handleOpenContractModal(employee)} color="secondary" title="Ver Contratos"><ArticleIcon /></IconButton>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* --- 5. RENDERIZAR EL MODAL --- */}
            <EmployeeModal
                open={isModalOpen}
                handleClose={handleCloseModal}
                handleSubmit={handleSubmit}
                employee={editingEmployee}
            />
            {/* --- RENDERIZAR MODAL DE CONTRATOS --- */}
            <ContractModal
                open={isContractModalOpen}
                handleClose={handleCloseContractModal}
                employee={selectedEmployee}
            />
        </Container>
    );
};

export default DashboardPage;