import { View, Text, SafeAreaView, FlatList } from 'react-native';
import React from 'react';
import { jobs } from 'data/jods';
import JobCard from './../components/jobcard';
import { router, useRouter } from 'expo-router';

const Index = () => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 px-4 pt-4">
        <View className="mb-4">
          <Text className="mb-2 text-3xl font-bold text-gray-800">งาน IT ทั้งหมด</Text>
          <Text className="text-base text-gray-600">
            พบ <Text className="font-semibold text-blue-600">{jobs.length}</Text> ตำแหน่งงานที่น่าสนใจ
          </Text>
        </View>

        <FlatList
            data={jobs}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => (
                <JobCard
                job={item}
                onPress={() => router.push(`/job/${item.id}`)} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
        />
        

      </View>
    </SafeAreaView>
  );
};

export default Index;

