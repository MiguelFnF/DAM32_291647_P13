import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import styles from './styles/styles';

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin,solana&vs_currencies=usd&include_24hr_change=true';

const CRYPTO_NAMES = {
  bitcoin: 'Bitcoin',
  ethereum: 'Ethereum',
  dogecoin: 'Dogecoin',
  solana: 'Solana',
};

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Load cached data instantly
  useEffect(() => {
    const loadCache = async () => {
      try {
        const cached = await AsyncStorage.getItem('cryptoData');
        if (cached) setData(JSON.parse(cached));
      } catch (e) {
        // Ignore cache errors
      }
      fetchData();
    };
    loadCache();
  }, []);

  // Fetch data from API
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Error de conexión');
      const result = await response.json();
      setData(result);
      await AsyncStorage.setItem('cryptoData', JSON.stringify(result));
    } catch (e) {
      setError('No se pudo actualizar. Mostrando datos guardados.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Pull-to-refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>Precios de Criptomonedas</Text>
      {loading && !data ? (
        <ActivityIndicator size="large" color="#2196f3" />
      ) : null}
      {error && (
        <Text style={styles.error}>{error}</Text>
      )}
      <ScrollView
        style={styles.scroll}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {data ? (
          Object.keys(CRYPTO_NAMES).map((key) => (
            <View key={key} style={styles.card}>
              <Text style={styles.cryptoName}>{CRYPTO_NAMES[key]}</Text>
              <Text style={styles.price}>${data[key]?.usd?.toLocaleString() ?? 'N/A'}</Text>
              <Text
                style={[
                  styles.change,
                  data[key]?.usd_24h_change > 0
                    ? styles.positive
                    : styles.negative,
                ]}
              >
                {data[key]?.usd_24h_change
                  ? `${data[key].usd_24h_change.toFixed(2)}%`
                  : 'N/A'}
              </Text>
            </View>
          ))
        ) : (
          !loading && (
            <Text style={styles.info}>
              No hay datos guardados. Conéctate a internet para actualizar.
            </Text>
          )
        )}
      </ScrollView>
    </View>
  );
}
