import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  ActivityIndicator,
  Text,
  Chip,
  Divider,
} from 'react-native-paper';
import { featuresAPI } from '../services/api';

const FeatureDetailScreen = ({ route, navigation }) => {
  const { feature: initialFeature } = route.params;
  const [feature, setFeature] = useState(initialFeature);
  const [loading, setLoading] = useState(false);
  const [voting, setVoting] = useState(false);

  useEffect(() => {
    loadFeatureDetails();
  }, []);

  const loadFeatureDetails = async () => {
    try {
      setLoading(true);
      const response = await featuresAPI.getFeature(feature.id);
      setFeature(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load feature details');
      console.error('Error loading feature details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (voteType) => {
    try {
      setVoting(true);
      
      // For demo purposes, using user_id 1
      const response = await featuresAPI.voteFeature(feature.id, {
        user_id: 1,
        vote_type: voteType,
      });
      
      // Reload feature details to get updated vote count
      await loadFeatureDetails();
      
      Alert.alert('Success', `Vote ${voteType === 1 ? 'upvoted' : 'downvoted'} successfully!`);
    } catch (error) {
      Alert.alert('Error', 'Failed to vote on feature');
      console.error('Error voting:', error);
    } finally {
      setVoting(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getVoteColor = (voteCount) => {
    if (voteCount > 0) return '#4CAF50';
    if (voteCount < 0) return '#F44336';
    return '#757575';
  };

  const getVoteIcon = (voteCount) => {
    if (voteCount > 0) return '👍';
    if (voteCount < 0) return '👎';
    return '🤷';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading feature details...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.header}>
            <Title style={styles.title}>{feature.title}</Title>
            <Chip
              mode="outlined"
              textStyle={{ color: getVoteColor(feature.vote_count) }}
              style={[
                styles.voteChip,
                { borderColor: getVoteColor(feature.vote_count) }
              ]}>
              {getVoteIcon(feature.vote_count)} {feature.vote_count > 0 ? '+' : ''}{feature.vote_count}
            </Chip>
          </View>

          <Divider style={styles.divider} />

          <Paragraph style={styles.description}>
            {feature.description}
          </Paragraph>

          <View style={styles.metadata}>
            <View style={styles.metadataItem}>
              <Text style={styles.metadataLabel}>Author:</Text>
              <Text style={styles.metadataValue}>{feature.author}</Text>
            </View>
            
            <View style={styles.metadataItem}>
              <Text style={styles.metadataLabel}>Created:</Text>
              <Text style={styles.metadataValue}>{formatDate(feature.created_at)}</Text>
            </View>
            
            <View style={styles.metadataItem}>
              <Text style={styles.metadataLabel}>Total Votes:</Text>
              <Text style={styles.metadataValue}>{feature.total_votes}</Text>
            </View>
          </View>
        </Card.Content>

        <Card.Actions style={styles.cardActions}>
          <Button
            mode="contained"
            onPress={() => handleVote(1)}
            loading={voting}
            disabled={voting}
            style={[styles.voteButton, styles.upvoteButton]}
            icon="thumb-up">
            Upvote
          </Button>
          <Button
            mode="contained"
            onPress={() => handleVote(-1)}
            loading={voting}
            disabled={voting}
            style={[styles.voteButton, styles.downvoteButton]}
            icon="thumb-down">
            Downvote
          </Button>
        </Card.Actions>
      </Card>

      <Card style={styles.statsCard}>
        <Card.Content>
          <Title style={styles.statsTitle}>Vote Statistics</Title>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Current Score</Text>
              <Text style={[styles.statValue, { color: getVoteColor(feature.vote_count) }]}>
                {feature.vote_count > 0 ? '+' : ''}{feature.vote_count}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Votes</Text>
              <Text style={styles.statValue}>{feature.total_votes}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Status</Text>
              <Text style={styles.statValue}>
                {feature.vote_count > 0 ? 'Popular' : feature.vote_count < 0 ? 'Controversial' : 'Neutral'}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    flex: 1,
    fontSize: 20,
    marginRight: 8,
  },
  voteChip: {
    alignSelf: 'flex-start',
  },
  divider: {
    marginVertical: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  metadata: {
    marginTop: 16,
  },
  metadataItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  metadataLabel: {
    fontWeight: 'bold',
    color: '#666',
  },
  metadataValue: {
    color: '#333',
  },
  cardActions: {
    justifyContent: 'space-around',
    paddingHorizontal: 16,
  },
  voteButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  upvoteButton: {
    backgroundColor: '#4CAF50',
  },
  downvoteButton: {
    backgroundColor: '#F44336',
  },
  statsCard: {
    elevation: 1,
  },
  statsTitle: {
    fontSize: 16,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FeatureDetailScreen; 