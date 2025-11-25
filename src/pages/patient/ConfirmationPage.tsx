import React from 'react';
import {
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Button,
  useColorModeValue,
  Badge,
  Divider,
  HStack,
  Icon,
} from '@chakra-ui/react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircleIcon, TimeIcon, InfoIcon } from '@chakra-ui/icons';
import { useLanguage } from '@/context/LanguageContext';
import { useQueue } from '@/context/QueueContext';

const ConfirmationPage: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const { t, language, setLanguage } = useLanguage();
  const { patients, services } = useQueue();
  const navigate = useNavigate();

  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');
  const successColor = useColorModeValue('green.500', 'green.300');

  const patient = patients.find((p) => p.id === patientId);
  const service = services.find((s) => s.id === patient?.serviceId);

  if (!patient) {
    return (
      <Box minH="100vh" bg={bgColor} py={8}>
        <Container maxW="md">
          <Box bg={cardBg} p={8} borderRadius="lg" shadow="md" textAlign="center">
            <Heading size="md" mb={4}>
              Patient not found
            </Heading>
            <Button onClick={() => navigate('/patient/join')}>Join Queue</Button>
          </Box>
        </Container>
      </Box>
    );
  }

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
              <Icon as={CheckCircleIcon} boxSize={16} color={successColor} />
              
              <Heading size="lg" textAlign="center">
                {t('patient.registrationSuccess')}
              </Heading>

              <Divider />

              <Box width="full">
                <VStack spacing={4} align="stretch">
                  <Box>
                    <Text fontSize="sm" color="gray.500" mb={1}>
                      {t('patient.yourToken')}
                    </Text>
                    <Badge
                      fontSize="3xl"
                      colorScheme="blue"
                      p={3}
                      borderRadius="md"
                      width="full"
                      textAlign="center"
                    >
                      {patient.token}
                    </Badge>
                  </Box>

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

                  <HStack spacing={4} justify="space-between">
                    <Box flex={1} bg="purple.50" p={4} borderRadius="md">
                      <Text fontSize="sm" color="gray.600" mb={1}>
                        {t('patient.position')}
                      </Text>
                      <Text fontSize="2xl" fontWeight="bold" color="purple.600">
                        {patient.position}
                      </Text>
                    </Box>

                    <Box flex={1} bg="orange.50" p={4} borderRadius="md">
                      <HStack spacing={2} mb={1}>
                        <Icon as={TimeIcon} color="orange.500" boxSize={4} />
                        <Text fontSize="sm" color="gray.600">
                          {t('patient.estimatedWait')}
                        </Text>
                      </HStack>
                      <Text fontSize="2xl" fontWeight="bold" color="orange.600">
                        {patient.eta === -1 
                          ? (language === 'en' ? 'Paused' : 'Pausado')
                          : `${patient.eta} ${t('patient.minutes')}`}
                      </Text>
                    </Box>
                  </HStack>
                </VStack>
              </Box>

              <Divider />

              <VStack width="full" spacing={3}>
                <Button
                  colorScheme="blue"
                  size="lg"
                  width="full"
                  onClick={() => navigate(`/patient/status/${patient.id}`)}
                >
                  {language === 'en' 
                    ? 'View Real-Time Status' 
                    : 'Ver Estado en Tiempo Real'}
                </Button>

                <Text fontSize="sm" color="gray.500" textAlign="center">
                  {language === 'en'
                    ? 'Save this link to check your status anytime'
                    : 'Guarda este enlace para verificar tu estado en cualquier momento'}
                </Text>
              </VStack>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default ConfirmationPage;
