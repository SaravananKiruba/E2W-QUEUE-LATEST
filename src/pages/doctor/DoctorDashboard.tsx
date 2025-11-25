import React, { useState } from 'react';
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
  Text,
  Flex,
  Spacer,
  useColorModeValue,
  Stat,
  StatLabel,
  StatNumber,
  Grid,
  GridItem,
  Switch,
  FormControl,
  FormLabel,
  useToast,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import { useQueue } from '@/context/QueueContext';
import { useAuth } from '@/context/AuthContext';
import { CheckIcon } from '@chakra-ui/icons';

const DoctorDashboard: React.FC = () => {
  const { patients, services, queueConfig, completePatient, updatePatient } = useQueue();
  const { user, logout } = useAuth();
  const toast = useToast();

  const [isAvailable, setIsAvailable] = useState(true);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Get doctor's service
  const doctorService = services.find((s) => s.doctorId === user?.id);

  // Get patients for this doctor's service
  const myPatients = patients
    .filter(
      (p) =>
        p.serviceId === doctorService?.id &&
        (p.status === 'waiting' || p.status === 'in-progress')
    )
    .sort((a, b) => a.position - b.position);

  const currentPatient = myPatients.find((p) => p.status === 'in-progress');
  const waitingPatients = myPatients.filter((p) => p.status === 'waiting');

  const handleCallNext = () => {
    if (!isAvailable) {
      toast({
        title: 'Error',
        description: 'Please set your status to Available first',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    if (currentPatient) {
      toast({
        title: 'Error',
        description: 'Please complete the current patient first',
        status: 'warning',
        duration: 3000,
      });
      return;
    }

    if (waitingPatients.length === 0) {
      toast({
        title: 'No Patients',
        description: 'There are no patients waiting in your queue',
        status: 'info',
        duration: 3000,
      });
      return;
    }

    const nextPatient = waitingPatients[0];
    updatePatient(nextPatient.id, { status: 'in-progress' });

    toast({
      title: 'Patient Called',
      description: `${nextPatient.name} (${nextPatient.token})`,
      status: 'success',
      duration: 3000,
    });
  };

  const handleComplete = () => {
    if (!currentPatient) return;

    completePatient(currentPatient.id);

    toast({
      title: 'Patient Completed',
      description: `${currentPatient.name} has been marked as completed`,
      status: 'success',
      duration: 2000,
    });
  };

  const toggleAvailability = () => {
    setIsAvailable(!isAvailable);
    toast({
      title: isAvailable ? 'Set to Unavailable' : 'Set to Available',
      status: 'info',
      duration: 2000,
    });
  };

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header */}
      <Box bg="white" borderBottom="1px" borderColor={borderColor} py={4} px={6}>
        <Flex align="center">
          <VStack align="start" spacing={0}>
            <Heading size="lg">Doctor Dashboard</Heading>
            <Text fontSize="sm" color="gray.600">
              {doctorService?.name || 'No Service Assigned'}
            </Text>
          </VStack>
          <Spacer />
          <HStack spacing={4}>
            <Text fontSize="sm" color="gray.600">
              {user?.name}
            </Text>
            <Button size="sm" colorScheme="red" variant="outline" onClick={logout}>
              Logout
            </Button>
          </HStack>
        </Flex>
      </Box>

      <Container maxW="container.xl" py={8}>
        <VStack spacing={6} align="stretch">
          {/* Status Card */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
              <GridItem>
                <FormControl display="flex" alignItems="center">
                  <FormLabel htmlFor="availability" mb="0" fontSize="lg" fontWeight="bold">
                    Availability Status
                  </FormLabel>
                  <Spacer />
                  <Switch
                    id="availability"
                    size="lg"
                    colorScheme="green"
                    isChecked={isAvailable}
                    onChange={toggleAvailability}
                  />
                  <Badge
                    ml={3}
                    colorScheme={isAvailable ? 'green' : 'red'}
                    fontSize="md"
                    px={3}
                    py={1}
                  >
                    {isAvailable ? 'Available' : 'Unavailable'}
                  </Badge>
                </FormControl>
              </GridItem>
              <GridItem>
                <Stat>
                  <StatLabel>Patients Waiting</StatLabel>
                  <StatNumber color="blue.500">{waitingPatients.length}</StatNumber>
                </Stat>
              </GridItem>
            </Grid>
          </Box>

          {queueConfig.state === 'paused' && (
            <Alert status="warning" borderRadius="md">
              <AlertIcon />
              <Text fontWeight="medium">
                The queue is currently paused by the admin. No patients can be called at this time.
              </Text>
            </Alert>
          )}

          {!isAvailable && (
            <Alert status="info" borderRadius="md">
              <AlertIcon />
              <Text fontWeight="medium">
                You are currently set to Unavailable. Please change your status to call patients.
              </Text>
            </Alert>
          )}

          {/* Current Patient */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Heading size="md" mb={4}>
              Current Patient
            </Heading>
            {currentPatient ? (
              <Box bg="green.50" p={6} borderRadius="md" border="2px solid" borderColor="green.200">
                <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={4} mb={4}>
                  <Box>
                    <Text fontSize="sm" color="gray.600">
                      Token
                    </Text>
                    <Text fontSize="2xl" fontWeight="bold" color="green.600">
                      {currentPatient.token}
                    </Text>
                  </Box>
                  <Box>
                    <Text fontSize="sm" color="gray.600">
                      Patient Name
                    </Text>
                    <Text fontSize="xl" fontWeight="bold">
                      {currentPatient.name}
                    </Text>
                  </Box>
                  <Box>
                    <Text fontSize="sm" color="gray.600">
                      Phone
                    </Text>
                    <Text fontSize="xl" fontWeight="bold">
                      {currentPatient.phone || 'N/A'}
                    </Text>
                  </Box>
                </Grid>
                <Button
                  leftIcon={<CheckIcon />}
                  colorScheme="green"
                  size="lg"
                  width="full"
                  onClick={handleComplete}
                >
                  Complete Consultation
                </Button>
              </Box>
            ) : (
              <Box textAlign="center" py={8}>
                <Text color="gray.500" mb={4}>
                  No patient currently in consultation
                </Text>
                <Button
                  colorScheme="blue"
                  size="lg"
                  onClick={handleCallNext}
                  isDisabled={!isAvailable || queueConfig.state === 'paused' || waitingPatients.length === 0}
                >
                  Call Next Patient
                </Button>
              </Box>
            )}
          </Box>

          {/* Waiting Queue */}
          <Box bg={bgColor} borderRadius="md" shadow="sm" overflowX="auto">
            <Box p={6} pb={4}>
              <Heading size="md">Waiting Queue</Heading>
            </Box>
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Position</Th>
                  <Th>Token</Th>
                  <Th>Name</Th>
                  <Th>Phone</Th>
                  <Th>Joined At</Th>
                  <Th>ETA (min)</Th>
                </Tr>
              </Thead>
              <Tbody>
                {waitingPatients.length === 0 ? (
                  <Tr>
                    <Td colSpan={6} textAlign="center" py={8}>
                      <Text color="gray.500">No patients waiting</Text>
                    </Td>
                  </Tr>
                ) : (
                  waitingPatients.map((patient, index) => (
                    <Tr
                      key={patient.id}
                      bg={index === 0 ? 'blue.50' : undefined}
                      fontWeight={index === 0 ? 'bold' : 'normal'}
                    >
                      <Td>{patient.position}</Td>
                      <Td>{patient.token}</Td>
                      <Td>{patient.name}</Td>
                      <Td>{patient.phone || 'N/A'}</Td>
                      <Td>{new Date(patient.joinedAt).toLocaleTimeString()}</Td>
                      <Td>
                        {patient.eta === -1 ? 'Paused' : patient.eta}
                      </Td>
                    </Tr>
                  ))
                )}
              </Tbody>
            </Table>
          </Box>

          {/* Quick Actions */}
          {waitingPatients.length > 0 && !currentPatient && (
            <Box bg="blue.50" p={6} borderRadius="md" border="1px solid" borderColor="blue.200">
              <Flex align="center">
                <Box flex={1}>
                  <Text fontWeight="bold" color="blue.700" mb={1}>
                    Next Patient Ready
                  </Text>
                  <Text color="gray.700">
                    {waitingPatients[0].name} - {waitingPatients[0].token}
                  </Text>
                </Box>
                <Button
                  colorScheme="blue"
                  size="lg"
                  onClick={handleCallNext}
                  isDisabled={!isAvailable || queueConfig.state === 'paused'}
                >
                  Call Now
                </Button>
              </Flex>
            </Box>
          )}
        </VStack>
      </Container>
    </Box>
  );
};

export default DoctorDashboard;
