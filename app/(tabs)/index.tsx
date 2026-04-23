import React from 'react';
import { View, Text, FlatList, Alert, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

import { PRODUCTS } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function HomeScreen() {
  const handleProductPress = (product: any) => {
    Alert.alert(
      product.name,
      `Harga: Rp ${product.price.toLocaleString('id-ID')}\nRating: ⭐ ${product.rating}`,
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      <ThemedView style={styles.header}>
        <Text style={styles.headerTitle}>🛍️ Toko Kita</Text>
        <Text style={styles.headerSubtitle}>
          {PRODUCTS.length} produk tersedia
        </Text>
      </ThemedView>
      <FlatList
        data={PRODUCTS}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={handleProductPress}
          />
        )}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={() => (
          <Text style={styles.listHeader}>
            Produk Terlaris Minggu Ini 🔥
          </Text>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyText}>Belum ada produk</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 2,
  },
  listContent: {
    paddingVertical: 12,
    paddingBottom: 32,
  },
  separator: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginHorizontal: 16,
  },
  listHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6b7280',
    paddingHorizontal: 16,
    paddingBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#9ca3af',
    fontWeight: '600',
  },
});


