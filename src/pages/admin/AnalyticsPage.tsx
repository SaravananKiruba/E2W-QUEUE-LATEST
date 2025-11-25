import React from 'react';
import {
  Box,
  Container,
  VStack,
  Heading,
  HStack,
  Button,
  Text,
  Flex,
  Spacer,
  useColorModeValue,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Grid,
  GridItem,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Progress,
} from '@chakra-ui/react';
import { ArrowBackIcon, DownloadIcon } from '@chakra-ui/icons';
import { useNavigate } from 'react-router-dom';
import { useQueue } from '@/context/QueueContext';
import { useAuth } from '@/context/AuthContext';

const AnalyticsPage: React.FC = () => {
  const { patients, services, analytics, exportQueueData } = useQueue();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Calculate service-wise statistics
  const serviceStats = services.map((service) => {
    const servicePatients = patients.filter((p) => p.serviceId === service.id);
    const completed = servicePatients.filter((p) => p.status === 'completed').length;
    const waiting = servicePatients.filter((p) => p.status === 'waiting').length;
    const cancelled = servicePatients.filter((p) => p.status === 'cancelled').length;
    const total = servicePatients.length;

    return {
      service,
      total,
      completed,
      waiting,
      cancelled,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  });

  // Hourly distribution (mock for demonstration)
  const hourlyData = Array.from({ length: 12 }, (_, i) => ({
    hour: `${8 + i}:00`,
    patients: Math.floor(Math.random() * 10) + 1,
  }));

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Header */}
      <Box bg="white" borderBottom="1px" borderColor={borderColor} py={4} px={6}>
        <Flex align="center">
          <HStack>
            <Button
              leftIcon={<ArrowBackIcon />}
              variant="ghost"
              onClick={() => navigate('/admin/dashboard')}
            >
              Back
            </Button>
            <Heading size="lg">Analytics & Reports</Heading>
          </HStack>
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
          {/* Export Options */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Flex align="center">
              <Box>
                <Heading size="md" mb={1}>
                  Export Queue Data
                </Heading>
                <Text fontSize="sm" color="gray.600">
                  Download today's queue report in PDF or CSV format
                </Text>
              </Box>
              <Spacer />
              <HStack>
                <Button
                  leftIcon={<DownloadIcon />}
                  colorScheme="red"
                  variant="outline"
                  onClick={() => exportQueueData('pdf')}
                >
                  Export PDF
                </Button>
                <Button
                  leftIcon={<DownloadIcon />}
                  colorScheme="green"
                  variant="outline"
                  onClick={() => exportQueueData('csv')}
                >
                  Export CSV
                </Button>
              </HStack>
            </Flex>
          </Box>

          {/* Key Metrics */}
          <Grid templateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap={4}>
            <GridItem>
              <Stat bg={bgColor} p={6} borderRadius="md" shadow="sm">
                <StatLabel>Total Patients Today</StatLabel>
                <StatNumber fontSize="4xl">{analytics.totalPatientsToday}</StatNumber>
                <StatHelpText>
                  <StatArrow type="increase" />
                  12% from yesterday
                </StatHelpText>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={6} borderRadius="md" shadow="sm">
                <StatLabel>Completed Today</StatLabel>
                <StatNumber fontSize="4xl" color="green.500">
                  {analytics.completedToday}
                </StatNumber>
                <StatHelpText>
                  {analytics.totalPatientsToday > 0
                    ? `${Math.round((analytics.completedToday / analytics.totalPatientsToday) * 100)}% completion rate`
                    : 'No data'}
                </StatHelpText>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={6} borderRadius="md" shadow="sm">
                <StatLabel>Cancelled Today</StatLabel>
                <StatNumber fontSize="4xl" color="red.500">
                  {analytics.cancelledToday}
                </StatNumber>
                <StatHelpText>
                  {analytics.totalPatientsToday > 0
                    ? `${Math.round((analytics.cancelledToday / analytics.totalPatientsToday) * 100)}% cancellation rate`
                    : 'No data'}
                </StatHelpText>
              </Stat>
            </GridItem>
            <GridItem>
              <Stat bg={bgColor} p={6} borderRadius="md" shadow="sm">
                <StatLabel>Currently Waiting</StatLabel>
                <StatNumber fontSize="4xl" color="blue.500">
                  {analytics.currentQueueSize}
                </StatNumber>
                <StatHelpText>Active in queue</StatHelpText>
              </Stat>
            </GridItem>
          </Grid>

          {/* Time Statistics */}
          <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
            <GridItem>
              <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
                <Heading size="md" mb={4}>
                  Average Wait Time
                </Heading>
                <Text fontSize="5xl" fontWeight="bold" color="orange.500" mb={2}>
                  {analytics.avgWaitingTime}
                  <Text as="span" fontSize="2xl" color="gray.600" ml={2}>
                    min
                  </Text>
                </Text>
                <Progress value={Math.min((analytics.avgWaitingTime / 60) * 100, 100)} colorScheme="orange" size="sm" />
                <Text fontSize="sm" color="gray.600" mt={2}>
                  Target: Under 30 minutes
                </Text>
              </Box>
            </GridItem>
            <GridItem>
              <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
                <Heading size="md" mb={4}>
                  Average Service Time
                </Heading>
                <Text fontSize="5xl" fontWeight="bold" color="purple.500" mb={2}>
                  {analytics.avgServiceTime}
                  <Text as="span" fontSize="2xl" color="gray.600" ml={2}>
                    min
                  </Text>
                </Text>
                <Progress value={Math.min((analytics.avgServiceTime / 45) * 100, 100)} colorScheme="purple" size="sm" />
                <Text fontSize="sm" color="gray.600" mt={2}>
                  Target: Under 20 minutes
                </Text>
              </Box>
            </GridItem>
          </Grid>

          {/* Service-wise Statistics */}
          <Box bg={bgColor} borderRadius="md" shadow="sm" overflowX="auto">
            <Box p={6} pb={4}>
              <Heading size="md">Service-wise Performance</Heading>
            </Box>
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Service</Th>
                  <Th>Total Patients</Th>
                  <Th>Completed</Th>
                  <Th>Waiting</Th>
                  <Th>Cancelled</Th>
                  <Th>Completion Rate</Th>
                  <Th>Avg. Time</Th>
                </Tr>
              </Thead>
              <Tbody>
                {serviceStats.map((stat) => (
                  <Tr key={stat.service.id}>
                    <Td fontWeight="bold">{stat.service.name}</Td>
                    <Td>{stat.total}</Td>
                    <Td>
                      <Badge colorScheme="green">{stat.completed}</Badge>
                    </Td>
                    <Td>
                      <Badge colorScheme="blue">{stat.waiting}</Badge>
                    </Td>
                    <Td>
                      <Badge colorScheme="red">{stat.cancelled}</Badge>
                    </Td>
                    <Td>
                      <HStack>
                        <Progress
                          value={stat.completionRate}
                          colorScheme="green"
                          size="sm"
                          width="80px"
                        />
                        <Text fontSize="sm">{stat.completionRate}%</Text>
                      </HStack>
                    </Td>
                    <Td>{stat.service.avgServiceTime} min</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Box>

          {/* Hourly Distribution */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Heading size="md" mb={6}>
              Patient Distribution (Today)
            </Heading>
            <Grid templateColumns="repeat(12, 1fr)" gap={2}>
              {hourlyData.map((data) => (
                <GridItem key={data.hour}>
                  <VStack spacing={1}>
                    <Box
                      width="100%"
                      height={`${data.patients * 15}px`}
                      bg="blue.400"
                      borderRadius="md"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      minHeight="30px"
                    >
                      <Text fontSize="xs" color="white" fontWeight="bold">
                        {data.patients}
                      </Text>
                    </Box>
                    <Text fontSize="xs" color="gray.600" transform="rotate(-45deg)" whiteSpace="nowrap">
                      {data.hour}
                    </Text>
                  </VStack>
                </GridItem>
              ))}
            </Grid>
            <Text fontSize="sm" color="gray.600" mt={4} textAlign="center">
              Number of patients by hour
            </Text>
          </Box>

          {/* Summary Box */}
          <Box bg="blue.50" p={6} borderRadius="md" border="1px solid" borderColor="blue.200">
            <Heading size="md" mb={4} color="blue.700">
              Today's Summary
            </Heading>
            <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={4}>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Peak Hour
                </Text>
                <Text fontSize="lg" fontWeight="bold">
                  {hourlyData.reduce((max, curr) => (curr.patients > max.patients ? curr : max)).hour}
                </Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Busiest Service
                </Text>
                <Text fontSize="lg" fontWeight="bold">
                  {serviceStats.reduce((max, curr) => (curr.total > max.total ? curr : max)).service.name}
                </Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Patient Flow Status
                </Text>
                <Badge colorScheme="green" fontSize="md">
                  Smooth
                </Badge>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Efficiency Score
                </Text>
                <Text fontSize="lg" fontWeight="bold" color="green.600">
                  85%
                </Text>
              </Box>
            </Grid>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default AnalyticsPage;
