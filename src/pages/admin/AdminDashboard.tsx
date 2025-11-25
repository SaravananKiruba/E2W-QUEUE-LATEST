import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  VStack,
  Heading,
  HStack,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Input,
  Select,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  FormControl,
  FormLabel,
  useToast,
  Text,
  Flex,
  Spacer,
  useColorModeValue,
  InputGroup,
  InputLeftElement,
  Stat,
  StatLabel,
  StatNumber,
  Grid,
  GridItem,
} from '@chakra-ui/react';
import {
  EditIcon,
  DeleteIcon,
  ChevronDownIcon,
  SearchIcon,
  AddIcon,
  DownloadIcon,
  RepeatIcon,
  SettingsIcon,
} from '@chakra-ui/icons';
import { FaPlay, FaPause, FaArrowUp, FaArrowDown, FaForward, FaCheck } from 'react-icons/fa';
import { useQueue } from '@/context/QueueContext';
import { useAuth } from '@/context/AuthContext';
import { Patient, QueueStatus } from '@/types';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  const {
    patients,
    services,
    queueConfig,
    analytics,
    addPatient,
    updatePatient,
    deletePatient,
    skipPatient,
    completePatient,
    reorderPatient,
    setQueueState,
    exportQueueData,
  } = useQueue();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const { isOpen: isAddOpen, onOpen: onAddOpen, onClose: onAddClose } = useDisclosure();
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterService, setFilterService] = useState('all');
  const [filterStatus, setFilterStatus] = useState<QueueStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'position' | 'joinedAt' | 'name'>('position');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Form states
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formService, setFormService] = useState('');
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Filter and sort patients
  const filteredPatients = useMemo(() => {
    let result = [...patients];

    // Search filter
    if (searchTerm) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.token.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.phone?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Service filter
    if (filterService !== 'all') {
      result = result.filter((p) => p.serviceId === filterService);
    }

    // Status filter
    if (filterStatus !== 'all') {
      result = result.filter((p) => p.status === filterStatus);
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'position') {
        comparison = a.position - b.position;
      } else if (sortBy === 'joinedAt') {
        comparison = new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime();
      } else if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [patients, searchTerm, filterService, filterStatus, sortBy, sortOrder]);

  const handleAddPatient = () => {
    if (!formName || !formService) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    addPatient(formName, formPhone, formService);
    
    toast({
      title: 'Patient Added',
      status: 'success',
      duration: 2000,
    });

    setFormName('');
    setFormPhone('');
    setFormService('');
    onAddClose();
  };

  const handleEditPatient = () => {
    if (!editingPatient || !formName || !formService) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    updatePatient(editingPatient.id, {
      name: formName,
      phone: formPhone,
      serviceId: formService,
    });

    toast({
      title: 'Patient Updated',
      status: 'success',
      duration: 2000,
    });

    setEditingPatient(null);
    setFormName('');
    setFormPhone('');
    setFormService('');
    onEditClose();
  };

  const openEditModal = (patient: Patient) => {
    setEditingPatient(patient);
    setFormName(patient.name);
    setFormPhone(patient.phone || '');
    setFormService(patient.serviceId);
    onEditOpen();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this patient?')) {
      deletePatient(id);
      toast({
        title: 'Patient Removed',
        status: 'info',
        duration: 2000,
      });
    }
  };

  const handleComplete = (id: string) => {
    completePatient(id);
    toast({
      title: 'Patient Completed',
      status: 'success',
      duration: 2000,
    });
  };

  const handleSkip = (id: string) => {
    skipPatient(id);
    toast({
      title: 'Patient Skipped',
      status: 'info',
      duration: 2000,
    });
  };

  const handleReorder = (id: string, direction: 'up' | 'down') => {
    const patient = patients.find((p) => p.id === id);
    if (!patient) return;

    const newPosition = direction === 'up' ? patient.position - 1 : patient.position + 1;
    if (newPosition < 1) return;

    reorderPatient(id, newPosition);
  };

  const toggleQueueState = () => {
    const newState = queueConfig.state === 'running' ? 'paused' : 'running';
    setQueueState(newState);
    toast({
      title: newState === 'running' ? 'Queue Started' : 'Queue Paused',
      status: 'info',
      duration: 2000,
    });
  };

  const getServiceName = (serviceId: string) => {
    return services.find((s) => s.id === serviceId)?.name || 'Unknown';
  };

  const statusColors: Record<QueueStatus, string> = {
    waiting: 'blue',
    'in-progress': 'green',
    completed: 'green',
    cancelled: 'red',
    skipped: 'orange',
  };

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header */}
      <Box bg="white" borderBottom="1px" borderColor={borderColor} py={4} px={6}>
        <Flex align="center">
          <Heading size="lg">Admin Dashboard</Heading>
          <Spacer />
          <HStack spacing={4}>
            <Text fontSize="sm" color="gray.600">
              {user?.name}
            </Text>
            <Button size="sm" variant="outline" onClick={() => navigate('/admin/settings')}>
              <SettingsIcon mr={2} />
              Settings
            </Button>
            <Button size="sm" colorScheme="red" variant="outline" onClick={logout}>
              Logout
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Container maxW="container.xl" py={8}>
        <VStack spacing={6} align="stretch">
          {/* Analytics Cards */}
          <Grid templateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap={4}>
            <GridItem>
              <Stat bg={bgColor} p={4} borderRadius="md" shadow="sm">
                <StatLabel>Total Patients Today</StatLabel>
                <StatNumber>{analytics.totalPatientsToday}</StatNumber>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={4} borderRadius="md" shadow="sm">
                <StatLabel>Active in Queue</StatLabel>
                <StatNumber color="blue.500">{analytics.currentQueueSize}</StatNumber>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={4} borderRadius="md" shadow="sm">
                <StatLabel>Completed Today</StatLabel>
                <StatNumber color="green.500">{analytics.completedToday}</StatNumber>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={4} borderRadius="md" shadow="sm">
                <StatLabel>Avg. Wait Time</StatLabel>
                <StatNumber>{analytics.avgWaitingTime} min</StatNumber>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={4} borderRadius="md" shadow="sm">
                <StatLabel>Avg. Service Time</StatLabel>
                <StatNumber>{analytics.avgServiceTime} min</StatNumber>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={4} borderRadius="md" shadow="sm">
                <StatLabel>Queue Status</StatLabel>
                <StatNumber>
                  <Badge colorScheme={queueConfig.state === 'running' ? 'green' : 'orange'} fontSize="md">
                    {queueConfig.state.toUpperCase()}
                  </Badge>
                </StatNumber>
              </Stat>
            </GridItem>
          </Grid>

          {/* Controls */}
          <Box bg={bgColor} p={4} borderRadius="md" shadow="sm">
            <Flex wrap="wrap" gap={3}>
              <Button
                leftIcon={queueConfig.state === 'running' ? <FaPause /> : <FaPlay />}
                colorScheme={queueConfig.state === 'running' ? 'orange' : 'green'}
                onClick={toggleQueueState}
              >
                {queueConfig.state === 'running' ? 'Pause Queue' : 'Start Queue'}
              </Button>
              <Button leftIcon={<AddIcon />} colorScheme="blue" onClick={onAddOpen}>
                Add Patient
              </Button>
              <Spacer />
              <Menu>
                <MenuButton as={Button} rightIcon={<ChevronDownIcon />} leftIcon={<DownloadIcon />}>
                  Export
                </MenuButton>
                <MenuList>
                  <MenuItem onClick={() => exportQueueData('pdf')}>Export as PDF</MenuItem>
                  <MenuItem onClick={() => exportQueueData('csv')}>Export as CSV</MenuItem>
                </MenuList>
              </Menu>
              <Button leftIcon={<RepeatIcon />} variant="outline" onClick={() => navigate('/admin/analytics')}>
                Analytics
              </Button>
            </Flex>
          </Box>

          {/* Filters */}
          <Box bg={bgColor} p={4} borderRadius="md" shadow="sm">
            <Grid templateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap={4}>
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <SearchIcon color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search by name, token, or phone"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>

              <Select
                value={filterService}
                onChange={(e) => setFilterService(e.target.value)}
              >
                <option value="all">All Services</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </Select>

              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as QueueStatus | 'all')}
              >
                <option value="all">All Statuses</option>
                <option value="waiting">Waiting</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </Select>

              <Select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
                <option value="position">Sort by Position</option>
                <option value="joinedAt">Sort by Join Time</option>
                <option value="name">Sort by Name</option>
              </Select>

              <Button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                variant="outline"
              >
                {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
              </Button>
            </Grid>
          </Box>

          {/* Queue Table */}
          <Box bg={bgColor} borderRadius="md" shadow="sm" overflowX="auto">
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Token</Th>
                  <Th>Name</Th>
                  <Th>Phone</Th>
                  <Th>Service</Th>
                  <Th>Status</Th>
                  <Th>Position</Th>
                  <Th>ETA (min)</Th>
                  <Th>Joined At</Th>
                  <Th>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {filteredPatients.length === 0 ? (
                  <Tr>
                    <Td colSpan={9} textAlign="center" py={8}>
                      <Text color="gray.500">No patients found</Text>
                    </Td>
                  </Tr>
                ) : (
                  filteredPatients.map((patient) => (
                    <Tr key={patient.id}>
                      <Td fontWeight="bold">{patient.token}</Td>
                      <Td>{patient.name}</Td>
                      <Td>{patient.phone || 'N/A'}</Td>
                      <Td>{getServiceName(patient.serviceId)}</Td>
                      <Td>
                        <Badge colorScheme={statusColors[patient.status]}>
                          {patient.status}
                        </Badge>
                      </Td>
                      <Td>{patient.status === 'waiting' || patient.status === 'in-progress' ? patient.position : '-'}</Td>
                      <Td>
                        {patient.status === 'waiting' || patient.status === 'in-progress'
                          ? patient.eta === -1
                            ? 'Paused'
                            : patient.eta
                          : '-'}
                      </Td>
                      <Td>{new Date(patient.joinedAt).toLocaleTimeString()}</Td>
                      <Td>
                        <HStack spacing={1}>
                          {(patient.status === 'waiting' || patient.status === 'in-progress') && (
                            <>
                              <IconButton
                                aria-label="Move up"
                                icon={<FaArrowUp />}
                                size="sm"
                                variant="ghost"
                                onClick={() => handleReorder(patient.id, 'up')}
                                isDisabled={patient.position === 1}
                              />
                              <IconButton
                                aria-label="Move down"
                                icon={<FaArrowDown />}
                                size="sm"
                                variant="ghost"
                                onClick={() => handleReorder(patient.id, 'down')}
                              />
                              <IconButton
                                aria-label="Skip"
                                icon={<FaForward />}
                                size="sm"
                                variant="ghost"
                                colorScheme="orange"
                                onClick={() => handleSkip(patient.id)}
                              />
                              <IconButton
                                aria-label="Complete"
                                icon={<FaCheck />}
                                size="sm"
                                variant="ghost"
                                colorScheme="green"
                                onClick={() => handleComplete(patient.id)}
                              />
                            </>
                          )}
                          <IconButton
                            aria-label="Edit"
                            icon={<EditIcon />}
                            size="sm"
                            variant="ghost"
                            onClick={() => openEditModal(patient)}
                          />
                          <IconButton
                            aria-label="Delete"
                            icon={<DeleteIcon />}
                            size="sm"
                            variant="ghost"
                            colorScheme="red"
                            onClick={() => handleDelete(patient.id)}
                          />
                        </HStack>
                      </Td>
                    </Tr>
                  ))
                )}
              </Tbody>
            </Table>
          </Box>
        </VStack>
      </Container>

      {/* Add Patient Modal */}
      <Modal isOpen={isAddOpen} onClose={onAddClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add Patient</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Name</FormLabel>
                <Input value={formName} onChange={(e) => setFormName(e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel>Phone</FormLabel>
                <Input value={formPhone} onChange={(e) => setFormPhone(e.target.value)} />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Service</FormLabel>
                <Select value={formService} onChange={(e) => setFormService(e.target.value)}>
                  <option value="">Select Service</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </Select>
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onAddClose}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={handleAddPatient}>
              Add
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Edit Patient Modal */}
      <Modal isOpen={isEditOpen} onClose={onEditClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Edit Patient</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Name</FormLabel>
                <Input value={formName} onChange={(e) => setFormName(e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel>Phone</FormLabel>
                <Input value={formPhone} onChange={(e) => setFormPhone(e.target.value)} />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Service</FormLabel>
                <Select value={formService} onChange={(e) => setFormService(e.target.value)}>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name}
                    </option>
                  ))}
                </Select>
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onEditClose}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={handleEditPatient}>
              Update
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default AdminDashboard;
