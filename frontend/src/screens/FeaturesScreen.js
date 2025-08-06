import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  FAB,
  ActivityIndicator,
  Text,
  Chip,
} from 'react-native-paper';
import { featuresAPI } from '../services/api';

const FeaturesScreen = ({ navigation }) => {
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [voting, setVoting] = useState({});

  useEffect(() => {
    loadFeatures();
  }, []);

  const loadFeatures = async () => {
    try {
      setLoading(true);
      const response = await featuresAPI.getFeatures();
      setFeatures(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load features');
      console.error('Error loading features:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFeatures();
    setRefreshing(false);
  };

  const handleVote = async (featureId, voteType) => {
    try {
      setVoting(prev => ({ ...prev, [featureId]: true }));
      
      // For demo purposes, using user_id 1
      const response = await featuresAPI.voteFeature(featureId, {
        user_id: 1,
        vote_type: voteType,
      });
      
      // Reload features to get updated vote counts
      await loadFeatures();
      
      Alert.alert('Success', `Vote ${voteType === 1 ? 'upvoted' : 'downvoted'} successfully!`);
    } catch (error) {
      Alert.alert('Error', 'Failed to vote on feature');
      console.error('Error voting:', error);
    } finally {
      setVoting(prev => ({ ...prev, [featureId]: false }));
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getVoteColor = (voteCount) => {
    if (voteCount > 0) return '#4CAF50';
    if (voteCount < 0) return '#F44336';
    return '#757575';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading features...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        {features.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No features found</Text>
            <Text style={styles.emptySubtext}>Be the first to suggest a feature!</Text>
          </View>
        ) : (
          features.map((feature) => (
            <Card key={feature.id} style={styles.card}>
              <Card.Content>
                <View style={styles.cardHeader}>
                  <Title style={styles.title}>{feature.title}</Title>
                  <Chip
                    mode="outlined"
                    textStyle={{ color: getVoteColor(feature.vote_count) }}
                    style={[
                      styles.voteChip,
                      { borderColor: getVoteColor(feature.vote_count) }
                    ]}>
                    {feature.vote_count > 0 ? '+' : ''}{feature.vote_count}
                  </Chip>
                </View>
                
                <Paragraph style={styles.description}>
                  {feature.description}
                </Paragraph>
                
                <View style={styles.cardFooter}>
                  <Text style={styles.author}>By {feature.author}</Text>
                  <Text style={styles.date}>{formatDate(feature.created_at)}</Text>
                </View>
              </Card.Content>
              
              <Card.Actions style={styles.cardActions}>
                <Button
                  mode="contained"
                  onPress={() => handleVote(feature.id, 1)}
                  loading={voting[feature.id]}
                  disabled={voting[feature.id]}
                  style={[styles.voteButton, styles.upvoteButton]}>
                  👍 Upvote
                </Button>
                <Button
                  mode="contained"
                  onPress={() => handleVote(feature.id, -1)}
                  loading={voting[feature.id]}
                  disabled={voting[feature.id]}
                  style={[styles.voteButton, styles.downvoteButton]}>
                  👎 Downvote
                </Button>
                <Button
                  mode="outlined"
                  onPress={() => navigation.navigate('FeatureDetail', { feature })}>
                  Details
                </Button>
              </Card.Actions>
            </Card>
          ))
        )}
      </ScrollView>
      
      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => navigation.navigate('AddFeature')}
        label="Add Feature"
      />
    </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 16,
    marginRight: 8,
  },
  voteChip: {
    alignSelf: 'flex-start',
  },
  description: {
    marginBottom: 12,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  author: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  date: {
    fontSize: 12,
    color: '#666',
  },
  cardActions: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  voteButton: {
    marginHorizontal: 4,
  },
  upvoteButton: {
    backgroundColor: '#4CAF50',
  },
  downvoteButton: {
    backgroundColor: '#F44336',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default FeaturesScreen; 