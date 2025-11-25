import React from 'react';
import {
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Button,
  useColorModeValue,
} from '@chakra-ui/react';
import { QRCodeSVG } from 'qrcode.react';
import { useLanguage } from '@/context/LanguageContext';
import { useNavigate } from 'react-router-dom';

const QRJoinPage: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');

  // In production, this would be the actual URL
  const joinUrl = `${window.location.origin}/patient/join`;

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

          <Box bg={cardBg} p={8} borderRadius="lg" shadow="md" textAlign="center">
            <Heading size="lg" mb={4}>
              {t('app.title')}
            </Heading>
            <Text fontSize="md" color="gray.600" mb={6}>
              {t('patient.scanQR')}
            </Text>

            <Box display="flex" justifyContent="center" mb={6}>
              <Box p={4} bg="white" borderRadius="md" border="2px solid" borderColor="gray.200">
                <QRCodeSVG value={joinUrl} size={200} />
              </Box>
            </Box>

            <Text fontSize="sm" color="gray.500" mb={4}>
              {t('common.or')}
            </Text>

            <Button
              colorScheme="blue"
              size="lg"
              width="full"
              onClick={() => navigate('/patient/join')}
            >
              {t('patient.joinQueue')}
            </Button>
          </Box>

          <Box textAlign="center">
            <Text fontSize="sm" color="gray.500">
              {t('patient.alreadyRegistered')}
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

export default QRJoinPage;
