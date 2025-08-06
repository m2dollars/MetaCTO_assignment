import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  TextInput,
  Button,
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
  Text,
} from 'react-native-paper';
import { featuresAPI } from '../services/api';

const AddFeatureScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (title.length < 5) {
      Alert.alert('Error', 'Title must be at least 5 characters long');
      return;
    }

    if (description.length < 10) {
      Alert.alert('Error', 'Description must be at least 10 characters long');
      return;
    }

    try {
      setLoading(true);
      
      // For demo purposes, using user_id 1
      const response = await featuresAPI.createFeature({
        title: title.trim(),
        description: description.trim(),
        user_id: 1,
      });

      Alert.alert(
        'Success',
        'Feature request created successfully!',
        [
          {
            text: 'OK',
            onPress: () => {
              setTitle('');
              setDescription('');
              navigation.goBack();
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create feature request');
      console.error('Error creating feature:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (title.trim() || description.trim()) {
      Alert.alert(
        'Discard Changes',
        'Are you sure you want to discard your changes?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Discard',
            style: 'destructive',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Suggest a New Feature</Title>
            <Paragraph style={styles.subtitle}>
              Help us improve by suggesting new features for the application.
            </Paragraph>

            <TextInput
              label="Feature Title"
              value={title}
              onChangeText={setTitle}
              mode="outlined"
              style={styles.input}
              placeholder="e.g., Dark Mode Support"
              maxLength={200}
              disabled={loading}
            />

            <TextInput
              label="Description"
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              style={styles.textArea}
              placeholder="Describe the feature in detail..."
              multiline
              numberOfLines={6}
              maxLength={1000}
              disabled={loading}
            />

            <View style={styles.characterCount}>
              <Text style={styles.characterText}>
                {description.length}/1000 characters
              </Text>
            </View>

            <View style={styles.buttonContainer}>
              <Button
                mode="outlined"
                onPress={handleCancel}
                style={[styles.button, styles.cancelButton]}
                disabled={loading}>
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleSubmit}
                loading={loading}
                disabled={loading || !title.trim() || !description.trim()}
                style={[styles.button, styles.submitButton]}>
                Submit Feature
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.tipsCard}>
          <Card.Content>
            <Title style={styles.tipsTitle}>Tips for Great Feature Requests</Title>
            <Paragraph style={styles.tip}>
              • Be specific about what you want to achieve
            </Paragraph>
            <Paragraph style={styles.tip}>
              • Explain the benefits for users
            </Paragraph>
            <Paragraph style={styles.tip}>
              • Consider implementation complexity
            </Paragraph>
            <Paragraph style={styles.tip}>
              • Provide examples if possible
            </Paragraph>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  title: {
    fontSize: 20,
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 24,
    color: '#666',
  },
  input: {
    marginBottom: 16,
  },
  textArea: {
    marginBottom: 8,
  },
  characterCount: {
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  characterText: {
    fontSize: 12,
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
  cancelButton: {
    borderColor: '#F44336',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
  },
  tipsCard: {
    elevation: 1,
  },
  tipsTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  tip: {
    marginBottom: 8,
    fontSize: 14,
    color: '#666',
  },
});

export default AddFeatureScreen; 