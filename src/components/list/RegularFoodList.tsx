import { View, Text, Image, ScrollView, FlatList } from 'react-native'
import React from 'react'
import ScalePress from '@components/ui/ScalePress'
import { cardStyles } from '@unistyles/cardStyles'
import { regularFoodData } from '@utils/dummyData';

const pairData = (data: any[]) => {
    const pairs = [];
    for (let i = 0; i < data.length; i += 2) {
        pairs.push(data.slice(i, i + 2));
    }
    return pairs;
};

const RegularFoodList = () => {

    const renderItems = (item: any) => {
        return (
            <ScalePress style={cardStyles.imageContainer} key={item?.id}>
                <Image source={{ uri: item?.imageUrl }} style={cardStyles.regularFoodImage} />
            </ScalePress>
        );
    };

    const renderColumn = ({ item }: any) => {
        return (
            <View style={{ marginRight: 5, marginLeft: 5 }}>
                {item.map(renderItems)}
            </View>
        );
    };

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <FlatList
                horizontal
                data={pairData(regularFoodData)}
                renderItem={renderColumn}
                keyExtractor={(_, i) => i.toString()}
                showsHorizontalScrollIndicator={false}
            />
        </ScrollView>
    );
};

export default RegularFoodList