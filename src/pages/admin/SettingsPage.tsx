import React, { useState } from 'react';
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
  FormControl,
  FormLabel,
  Switch,
  Grid,
  useToast,
  Divider,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Select,
} from '@chakra-ui/react';
import { ArrowBackIcon } from '@chakra-ui/icons';
import { useNavigate } from 'react-router-dom';
import { useQueue } from '@/context/QueueContext';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

const SettingsPage: React.FC = () => {
  const { services, queueConfig, updateServiceTime } = useQueue();
  const { user, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const toast = useToast();

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const [serviceTimes, setServiceTimes] = useState<{ [key: string]: number }>(
    services.reduce((acc, service) => {
      acc[service.id] = service.avgServiceTime;
      return acc;
    }, {} as { [key: string]: number })
  );

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [whatsappEnabled, setWhatsappEnabled] = useState(false);
  const [emailEnabled, setEmailEnabled] = useState(false);

  const handleSaveServiceTime = (serviceId: string) => {
    updateServiceTime(serviceId, serviceTimes[serviceId]);
    toast({
      title: 'Service Time Updated',
      description: 'The average service time has been updated successfully',
      status: 'success',
      duration: 2000,
    });
  };

  const handleSaveNotifications = () => {
    toast({
      title: 'Notification Settings Saved',
      description: 'Your notification preferences have been updated',
      status: 'success',
      duration: 2000,
    });
  };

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
            <Heading size="lg">Settings</Heading>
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
          {/* Language Settings */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Heading size="md" mb={6}>
              Language Settings
            </Heading>
            <FormControl>
              <FormLabel>Default Language</FormLabel>
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'es')}
                maxW="300px"
              >
                <option value="en">English</option>
                <option value="es">Español (Spanish)</option>
              </Select>
              <Text fontSize="sm" color="gray.600" mt={2}>
                This will change the default language for patient-facing pages
              </Text>
            </FormControl>
          </Box>

          {/* Service Time Configuration */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Heading size="md" mb={6}>
              Service Time Configuration
            </Heading>
            <Text fontSize="sm" color="gray.600" mb={6}>
              Set the average consultation time for each service. This affects ETA calculations.
            </Text>
            <VStack spacing={6} align="stretch">
              {services.map((service) => (
                <Box key={service.id}>
                  <Grid templateColumns={{ base: '1fr', md: '2fr 1fr 1fr' }} gap={4} alignItems="end">
                    <Box>
                      <FormLabel>{service.name}</FormLabel>
                      <Text fontSize="sm" color="gray.600">
                        Average consultation time
                      </Text>
                    </Box>
                    <FormControl>
                      <NumberInput
                        value={serviceTimes[service.id]}
                        onChange={(_, value) =>
                          setServiceTimes({ ...serviceTimes, [service.id]: value })
                        }
                        min={1}
                        max={120}
                      >
                        <NumberInputField />
                        <NumberInputStepper>
                          <NumberIncrementStepper />
                          <NumberDecrementStepper />
                        </NumberInputStepper>
                      </NumberInput>
                      <Text fontSize="xs" color="gray.500" mt={1}>
                        minutes
                      </Text>
                    </FormControl>
                    <Button
                      colorScheme="blue"
                      onClick={() => handleSaveServiceTime(service.id)}
                      isDisabled={serviceTimes[service.id] === service.avgServiceTime}
                    >
                      Save
                    </Button>
                  </Grid>
                  {service.id !== services[services.length - 1].id && <Divider mt={4} />}
                </Box>
              ))}
            </VStack>
          </Box>

          {/* Notification Settings */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Heading size="md" mb={6}>
              Notification Settings
            </Heading>
            <VStack spacing={6} align="stretch">
              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="notifications" mb="0" flex="1">
                  <Text fontWeight="bold">Enable Notifications</Text>
                  <Text fontSize="sm" color="gray.600">
                    Send notifications to patients when their turn is approaching
                  </Text>
                </FormLabel>
                <Switch
                  id="notifications"
                  size="lg"
                  colorScheme="blue"
                  isChecked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                />
              </FormControl>

              <Divider />

              <Text fontWeight="bold" color="gray.700">
                Notification Channels
              </Text>

              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="sms" mb="0" flex="1">
                  <Text>SMS Notifications</Text>
                  <Text fontSize="sm" color="gray.600">
                    Send notifications via SMS (requires SMS gateway configuration)
                  </Text>
                </FormLabel>
                <Switch
                  id="sms"
                  colorScheme="blue"
                  isChecked={smsEnabled}
                  onChange={(e) => setSmsEnabled(e.target.checked)}
                  isDisabled={!notificationsEnabled}
                />
              </FormControl>

              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="whatsapp" mb="0" flex="1">
                  <Text>WhatsApp Notifications</Text>
                  <Text fontSize="sm" color="gray.600">
                    Send notifications via WhatsApp (requires WhatsApp Business API)
                  </Text>
                </FormLabel>
                <Switch
                  id="whatsapp"
                  colorScheme="green"
                  isChecked={whatsappEnabled}
                  onChange={(e) => setWhatsappEnabled(e.target.checked)}
                  isDisabled={!notificationsEnabled}
                />
              </FormControl>

              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="email" mb="0" flex="1">
                  <Text>Email Notifications</Text>
                  <Text fontSize="sm" color="gray.600">
                    Send notifications via email (requires email server configuration)
                  </Text>
                </FormLabel>
                <Switch
                  id="email"
                  colorScheme="purple"
                  isChecked={emailEnabled}
                  onChange={(e) => setEmailEnabled(e.target.checked)}
                  isDisabled={!notificationsEnabled}
                />
              </FormControl>

              <Divider />

              <FormControl>
                <FormLabel>Notification Threshold</FormLabel>
                <NumberInput defaultValue={queueConfig.notificationThreshold} min={1} max={10} maxW="200px">
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
                <Text fontSize="sm" color="gray.600" mt={2}>
                  Send notifications when patient is this many positions away from their turn
                </Text>
              </FormControl>

              <Button colorScheme="blue" onClick={handleSaveNotifications} maxW="200px">
                Save Notification Settings
              </Button>
            </VStack>
          </Box>

          {/* Queue Configuration */}
          <Box bg={bgColor} p={6} borderRadius="md" shadow="sm">
            <Heading size="md" mb={6}>
              Queue Configuration
            </Heading>
            <VStack spacing={6} align="stretch">
              <FormControl>
                <FormLabel>Default Service Time</FormLabel>
                <NumberInput defaultValue={queueConfig.defaultServiceTime} min={1} max={120} maxW="200px">
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
                <Text fontSize="sm" color="gray.600" mt={2}>
                  Default consultation time (in minutes) when service-specific time is not set
                </Text>
              </FormControl>

              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="autostart" mb="0" flex="1">
                  <Text>Auto-start Queue Daily</Text>
                  <Text fontSize="sm" color="gray.600">
                    Automatically start the queue at opening time
                  </Text>
                </FormLabel>
                <Switch id="autostart" colorScheme="blue" defaultChecked />
              </FormControl>

              <FormControl display="flex" alignItems="center">
                <FormLabel htmlFor="autorefresh" mb="0" flex="1">
                  <Text>Auto-refresh Patient Status</Text>
                  <Text fontSize="sm" color="gray.600">
                    Automatically refresh patient status page every 10 seconds
                  </Text>
                </FormLabel>
                <Switch id="autorefresh" colorScheme="blue" defaultChecked />
              </FormControl>

              <Button colorScheme="blue" maxW="200px">
                Save Queue Settings
              </Button>
            </VStack>
          </Box>

          {/* System Information */}
          <Box bg="blue.50" p={6} borderRadius="md" border="1px solid" borderColor="blue.200">
            <Heading size="md" mb={4} color="blue.700">
              System Information
            </Heading>
            <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={4}>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Version
                </Text>
                <Text fontSize="lg" fontWeight="bold">
                  1.0.0
                </Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Last Updated
                </Text>
                <Text fontSize="lg" fontWeight="bold">
                  November 2025
                </Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Active Services
                </Text>
                <Text fontSize="lg" fontWeight="bold">
                  {services.filter((s) => s.isActive).length}
                </Text>
              </Box>
              <Box>
                <Text fontSize="sm" color="gray.600">
                  System Status
                </Text>
                <Text fontSize="lg" fontWeight="bold" color="green.600">
                  Operational
                </Text>
              </Box>
            </Grid>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default SettingsPage;
