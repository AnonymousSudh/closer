import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Alert 
} from 'react-native';
import { useVerifyCodeMutation, useResendCodeMutation } from '../../services/api/loginApi';

interface OtpVerificationProps {
  phoneNumber: string; // passed from previous screen
}

const OtpVerification: React.FC<OtpVerificationProps> = ({ phoneNumber }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(42);
  const [verifyCode, { isLoading: isVerifying }] = useVerifyCodeMutation();
  const [resendCode, { isLoading: isResending }] = useResendCodeMutation();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNumberPress = (number: string) => {
    const emptyIndex = otp.findIndex(digit => digit === '');
    if (emptyIndex !== -1) {
      const newOtp = [...otp];
      newOtp[emptyIndex] = number;
      setOtp(newOtp);
      
      // Auto-verify when all 4 digits entered
      if (emptyIndex === 3) {
        handleVerify(newOtp.join(''));
      }
    }
  };

  const handleBackspace = () => {
    const lastFilledIndex = otp.map(digit => digit !== '').lastIndexOf(true);
    if (lastFilledIndex !== -1) {
      const newOtp = [...otp];
      newOtp[lastFilledIndex] = '';
      setOtp(newOtp);
    }
  };

  const handleVerify = async (code: string) => {
    try {
      const result = await verifyCode({ 
        phone: phoneNumber, 
        code 
      }).unwrap();
      
      if (result.success) {
        Alert.alert('Success', 'Phone verified successfully!');
        // Navigate to next screen
      }
    } catch (error) {
      Alert.alert('Error', 'Invalid verification code');
      setOtp(['', '', '', '']); // Reset OTP
    }
  };

  const handleResend = async () => {
    try {
      await resendCode({ phone: phoneNumber }).unwrap();
      setTimer(42);
      Alert.alert('Code Sent', 'New verification code sent!');
    } catch (error) {
      Alert.alert('Error', 'Failed to resend code');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      {/* Timer */}
      <Text style={styles.timer}>{formatTime(timer)}</Text>
      
      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Type the verification code{'\n'}we've sent you
      </Text>

      {/* OTP Input Boxes - Updated Design */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => {
          const isFilled = digit !== '';
          const isNext = !isFilled && otp.slice(0, index).every(d => d !== '');
          const isEmpty = !isFilled && !isNext;
          
          return (
            <View key={index} style={[
              styles.otpBox,
              isFilled && styles.filledBox,
              isNext && styles.nextBox,
              isEmpty && styles.emptyBox
            ]}>
              <Text style={[
                styles.otpText,
                isFilled && styles.filledText,
                isNext && styles.nextText,
                isEmpty && styles.emptyText
              ]}>
                {digit || '0'}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Number Pad */}
      <View style={styles.numberPad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
          <TouchableOpacity
            key={number}
            style={styles.numberButton}
            onPress={() => handleNumberPress(number.toString())}
          >
            <Text style={styles.numberText}>{number}</Text>
          </TouchableOpacity>
        ))}
        
        <View style={styles.numberButton} />
        
        <TouchableOpacity
          style={styles.numberButton}
          onPress={() => handleNumberPress('0')}
        >
          <Text style={styles.numberText}>0</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.numberButton}
          onPress={handleBackspace}
        >
          <Text style={styles.backspaceText}>⌫</Text>
        </TouchableOpacity>
      </View>

      {/* Send Again Button */}
      <TouchableOpacity 
        style={styles.resendButton} 
        onPress={handleResend}
        disabled={timer > 0 || isResending}
      >
        <Text style={[
          styles.resendText,
          (timer > 0 || isResending) && styles.disabledText
        ]}>
          Send again
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    padding: 20 
  },
  backButton: { 
    marginTop: 40, 
    alignSelf: 'flex-start',
    padding: 10 
  },
  backArrow: { 
    fontSize: 24, 
    color: '#e83c5c' 
  },
  timer: { 
    fontSize: 36, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginTop: 60,
    color: '#333' 
  },
  subtitle: { 
    fontSize: 16, 
    color: '#666', 
    textAlign: 'center', 
    marginTop: 15,
    marginBottom: 50,
    lineHeight: 22
  },
  
  // OTP Container Styles - Matching Your Image
  otpContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    marginBottom: 60,
    paddingHorizontal: 20
  },
  otpBox: { 
    width: 65, 
    height: 75, 
    borderRadius: 15, 
    marginHorizontal: 8,
    justifyContent: 'center', 
    alignItems: 'center',
    borderWidth: 2
  },
  
  // Filled boxes (red background, white text)
  filledBox: { 
    backgroundColor: '#e83c5c',
    borderColor: '#e83c5c'
  },
  
  // Next input box (white background, red border)
  nextBox: {
    backgroundColor: '#fff',
    borderColor: '#e83c5c'
  },
  
  // Empty boxes (white background, gray border)
  emptyBox: { 
    backgroundColor: '#fff',
    borderColor: '#e0e0e0'
  },
  
  // Text Styles
  otpText: {
    fontSize: 32,
    fontWeight: 'bold'
  },
  filledText: { 
    color: '#fff' 
  },
  nextText: { 
    color: '#e83c5c'
  },
  emptyText: { 
    color: '#d0d0d0' 
  },

  // Number Pad Styles
  numberPad: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'center',
    marginBottom: 40
  },
  numberButton: { 
    width: 80, 
    height: 80, 
    justifyContent: 'center', 
    alignItems: 'center',
    margin: 12
  },
  numberText: { 
    fontSize: 28, 
    color: '#333',
    fontWeight: '500' 
  },
  backspaceText: { 
    fontSize: 24, 
    color: '#666' 
  },
  
  // Resend Button
  resendButton: { 
    alignItems: 'center',
    paddingVertical: 15
  },
  resendText: { 
    fontSize: 16, 
    color: '#e83c5c',
    fontWeight: '500' 
  },
  disabledText: {
    color: '#ccc'
  }
});

export default OtpVerification;
