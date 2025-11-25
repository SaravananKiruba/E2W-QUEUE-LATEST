import React, { useState } from 'react';
import {
  Box,
  Container,
  VStack,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Select,
  Button,
  Text,
  useColorModeValue,
  useToast,
} from '@chakra-ui/react';
import { useLanguage } from '@/context/LanguageContext';
import { useQueue } from '@/context/QueueContext';
import { useNavigate } from 'react-router-dom';

const PatientJoinPage: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { addPatient, services } = useQueue();
  const navigate = useNavigate();
  const toast = useToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !serviceId) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    try {
      const patient = addPatient(name, phone, serviceId);
      
      toast({
        title: t('patient.registrationSuccess'),
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      // Navigate to confirmation page
      navigate(`/patient/confirmation/${patient.id}`);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to register. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <Heading size="lg" mb={6} textAlign="center">
              {t('patient.joinQueue')}
            </Heading>

            <form onSubmit={handleSubmit}>
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>{t('patient.name')}</FormLabel>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('patient.name')}
                    size="lg"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>{t('patient.phone')}</FormLabel>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('patient.phone')}
                    type="tel"
                    size="lg"
                  />
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>{t('patient.service')}</FormLabel>
                  <Select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    placeholder={t('patient.service')}
                    size="lg"
                  >
                    {services
                      .filter((s) => s.isActive)
                      .map((service) => (
                        <option key={service.id} value={service.id}>
                          {language === 'en' ? service.name : service.nameEs}
                        </option>
                      ))}
                  </Select>
                </FormControl>

                <Button
                  type="submit"
                  colorScheme="blue"
                  size="lg"
                  width="full"
                  isLoading={isSubmitting}
                  mt={4}
                >
                  {t('patient.register')}
                </Button>
              </VStack>
            </form>
          </Box>

          <Box textAlign="center">
            <Text fontSize="sm" color="gray.500">
              {language === 'en' 
                ? 'Already registered?' 
                : '¿Ya registrado?'}
            </Text>
            <Button
              variant="link"
              colorScheme="blue"
              onClick={() => navigate('/patient/status')}
            >
              {t('patient.checkStatus')}
            </Button>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};

export default PatientJoinPage;
