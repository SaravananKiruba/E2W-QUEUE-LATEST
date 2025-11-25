import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Button,
  useColorModeValue,
  Badge,
  HStack,
  Icon,
  Alert,
  AlertIcon,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  useDisclosure,
  useToast,
  Progress,
} from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { TimeIcon, InfoIcon } from '@chakra-ui/icons';
import { useLanguage } from '@/context/LanguageContext';
import { useQueue } from '@/context/QueueContext';

const PatientStatusPage: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const { t, language, setLanguage } = useLanguage();
  const { patients, services, updatePatient, queueConfig } = useQueue();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = React.useRef<HTMLButtonElement>(null);

  const [autoRefresh, setAutoRefresh] = useState(true);

  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');

  const patient = patients.find((p) => p.id === patientId);
  const service = services.find((s) => s.id === patient?.serviceId);

  // Auto-refresh every 10 seconds
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      // Force a re-render to show updated queue
      setAutoRefresh(true);
    }, 10000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleCancelToken = () => {
    if (!patient) return;

    updatePatient(patient.id, { status: 'cancelled' });
    onClose();

    toast({
      title: language === 'en' ? 'Token Cancelled' : 'Turno Cancelado',
      description: language === 'en' 
        ? 'Your token has been cancelled successfully' 
        : 'Tu turno ha sido cancelado exitosamente',
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
  };

  if (!patient) {
    return (
      <Box minH="100vh" bg={bgColor} py={8}>
        <Container maxW="md">
          <Box bg={cardBg} p={8} borderRadius="lg" shadow="md" textAlign="center">
            <Heading size="md" mb={4}>
              {language === 'en' ? 'Patient not found' : 'Paciente no encontrado'}
            </Heading>
          </Box>
        </Container>
      </Box>
    );
  }

  const statusColor = {
    waiting: 'blue',
    'in-progress': 'green',
    completed: 'green',
    cancelled: 'red',
    skipped: 'orange',
  };

  const isPaused = queueConfig.state === 'paused';
  const totalWaiting = patients.filter(
    (p) => p.serviceId === patient.serviceId && p.status === 'waiting'
  ).length;

  return (
    <Box minH="100vh" bg={bgColor} py={8}>
      <Container maxW="md">
        <VStack spacing={8} align="stretch">
          <Box textAlign="right">
            <Button
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              variant="outline"
            >
              {language === 'en' ? 'Español' : 'English'}
            </Button>
          </Box>

          <Box bg={cardBg} p={8} borderRadius="lg" shadow="md">
            <VStack spacing={6}>
              <Heading size="lg" textAlign="center">
                {t('queue.status')}
              </Heading>

              {isPaused && (
                <Alert status="warning" borderRadius="md">
                  <AlertIcon />
                  <Text fontWeight="medium">{t('patient.queuePaused')}</Text>
                </Alert>
              )}

              {patient.status === 'in-progress' && (
                <Alert status="success" borderRadius="md">
                  <AlertIcon />
                  <Text fontWeight="medium">
                    {language === 'en' 
                      ? "It's your turn! Please proceed to the consultation room." 
                      : '¡Es tu turno! Por favor dirígete a la sala de consulta.'}
                  </Text>
                </Alert>
              )}

              {patient.status === 'completed' && (
                <Alert status="info" borderRadius="md">
                  <AlertIcon />
                  <Text fontWeight="medium">
                    {language === 'en' 
                      ? 'Your consultation has been completed.' 
                      : 'Tu consulta ha sido completada.'}
                  </Text>
                </Alert>
              )}

              {patient.status === 'cancelled' && (
                <Alert status="error" borderRadius="md">
                  <AlertIcon />
                  <Text fontWeight="medium">
                    {language === 'en' 
                      ? 'Your token has been cancelled.' 
                      : 'Tu turno ha sido cancelado.'}
                  </Text>
                </Alert>
              )}

              <Box width="full">
                <VStack spacing={4} align="stretch">
                  <Box>
                    <Text fontSize="sm" color="gray.500" mb={1}>
                      {t('patient.yourToken')}
                    </Text>
                    <Badge
                      fontSize="2xl"
                      colorScheme={statusColor[patient.status]}
                      p={3}
                      borderRadius="md"
                      width="full"
                      textAlign="center"
                    >
                      {patient.token}
                    </Badge>
                  </Box>

                  <HStack>
                    <Badge colorScheme={statusColor[patient.status]} fontSize="md" px={3} py={1}>
                      {t(`queue.${patient.status}`)}
                    </Badge>
                  </HStack>

                  <Box bg="blue.50" p={4} borderRadius="md">
                    <HStack spacing={3} mb={2}>
                      <Icon as={InfoIcon} color="blue.500" />
                      <Text fontWeight="bold">
                        {language === 'en' ? 'Service' : 'Servicio'}
                      </Text>
                    </HStack>
                    <Text fontSize="lg">
                      {language === 'en' ? service?.name : service?.nameEs}
                    </Text>
                  </Box>

                  {patient.status === 'waiting' && (
                    <>
                      <HStack spacing={4} justify="space-between">
                        <Box flex={1} bg="purple.50" p={4} borderRadius="md">
                          <Text fontSize="sm" color="gray.600" mb={1}>
                            {t('patient.position')}
                          </Text>
                          <Text fontSize="3xl" fontWeight="bold" color="purple.600">
                            {patient.position}
                          </Text>
                          <Text fontSize="xs" color="gray.500" mt={1}>
                            {language === 'en' ? `of ${totalWaiting}` : `de ${totalWaiting}`}
                          </Text>
                        </Box>

                        <Box flex={1} bg="orange.50" p={4} borderRadius="md">
                          <HStack spacing={2} mb={1}>
                            <Icon as={TimeIcon} color="orange.500" boxSize={4} />
                            <Text fontSize="sm" color="gray.600">
                              {t('patient.estimatedWait')}
                            </Text>
                          </HStack>
                          <Text fontSize="3xl" fontWeight="bold" color="orange.600">
                            {patient.eta === -1 
                              ? '⏸'
                              : patient.eta}
                          </Text>
                          {patient.eta !== -1 && (
                            <Text fontSize="xs" color="gray.500" mt={1}>
                              {t('patient.minutes')}
                            </Text>
                          )}
                        </Box>
                      </HStack>

                      {patient.position <= 3 && patient.position > 0 && !isPaused && (
                        <Alert status="warning" borderRadius="md">
                          <AlertIcon />
                          <Text fontSize="sm">
                            {language === 'en'
                              ? 'Your turn is coming soon! Please stay nearby.'
                              : '¡Tu turno está próximo! Por favor permanece cerca.'}
                          </Text>
                        </Alert>
                      )}

                      <Box>
                        <HStack justify="space-between" mb={2}>
                          <Text fontSize="sm" color="gray.600">
                            {language === 'en' ? 'Queue Progress' : 'Progreso de Cola'}
                          </Text>
                          <Text fontSize="sm" color="gray.600">
                            {Math.round(((totalWaiting - patient.position) / totalWaiting) * 100)}%
                          </Text>
                        </HStack>
                        <Progress
                          value={((totalWaiting - patient.position) / totalWaiting) * 100}
                          colorScheme="blue"
                          borderRadius="full"
                          size="sm"
                        />
                      </Box>
                    </>
                  )}
                </VStack>
              </Box>

              <Box width="full" pt={4} borderTop="1px solid" borderColor="gray.200">
                <HStack spacing={2} justify="center" mb={4}>
                  <Icon as={TimeIcon} color="gray.400" boxSize={3} />
                  <Text fontSize="xs" color="gray.500">
                    {language === 'en' 
                      ? 'Auto-refreshing every 10 seconds' 
                      : 'Actualización automática cada 10 segundos'}
                  </Text>
                </HStack>

                {patient.status === 'waiting' && (
                  <Button
                    colorScheme="red"
                    variant="outline"
                    size="lg"
                    width="full"
                    onClick={onOpen}
                  >
                    {t('patient.cancelToken')}
                  </Button>
                )}
              </Box>
            </VStack>
          </Box>
        </VStack>
      </Container>

      <AlertDialog
        isOpen={isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              {t('patient.cancelToken')}
            </AlertDialogHeader>

            <AlertDialogBody>
              {t('patient.confirmCancel')}
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose}>
                {t('common.cancel')}
              </Button>
              <Button colorScheme="red" onClick={handleCancelToken} ml={3}>
                {t('common.confirm')}
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  );
};

export default PatientStatusPage;
