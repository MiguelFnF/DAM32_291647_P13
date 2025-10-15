import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 16,
    textAlign: 'center',
  },
  scroll: {
    marginTop: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  cryptoName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2196f3',
    marginBottom: 6,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  change: {
    fontSize: 16,
    fontWeight: '500',
  },
  positive: {
    color: '#43a047',
  },
  negative: {
    color: '#e53935',
  },
  error: {
    color: '#e53935',
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 16,
  },
  info: {
    color: '#666',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
  },
});