import { View, Text, Image, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import React from 'react'
import ScalePress from '@components/ui/ScalePress'
import { navigate } from '@utils/NavigationUtils'
import { cardStyles } from '@unistyles/cardStyles'
import CustomText from '@components/global/CustomText'
import { Colors } from '@unistyles/Constants'
import CustomGradient from '@components/global/CustomGradient'
import { recommendedListData } from '@utils/dummyData'


const pairData = (data: any[]) => {
    const pairs = [];
    for (let i = 0; i < data.length; i += 2) {
        pairs.push(data.slice(i, i + 2));
    }
    return pairs;
};

const RecommendedList = () => {
    const renderCard = (item: any) => {
        return (
            <ScalePress style={cardStyles.itemContainer} onPress={() => navigate('RestuarantScreen', { item })} key={item.id.toString()}>
                <View style={cardStyles.imageContainer}>
                    <Image source={{ uri: item?.imageUrl }} style={cardStyles.itemImage} />
                    {
                        item?.discount && (
                            <View style={cardStyles.discountContainer}>
                                <CustomText color={Colors.background} fontSize={10} fontFamily='Okra-Medium'> {item?.discount}</CustomText>
                                {item?.discountAmount && (
                                    <CustomText style={{ lineHeight: 11 }} color={Colors.background} fontSize={9} fontFamily='Okra-Medium'>{item?.discountAmount}</CustomText>
                                )}
                                <CustomGradient position='bottom' />
                            </View>
                        )
                    }

                    <TouchableOpacity style={cardStyles.bookmarkIcon}>
                        <Image source={require('@assets/icons/bookmark.png')} style={cardStyles.bookmarkIconImage} />
                    </TouchableOpacity>
                    <CustomGradient position='bottom' />
                </View>

                <View style={cardStyles.itemInfo}>
                    <CustomText fontSize={10} color={Colors.text} fontFamily='Okra-Medium' numberofLines={1}>{item?.name}</CustomText>
                    <View style={cardStyles.flexRow}>
                        <Image source={require('@assets/icons/clock.png')} style={cardStyles.clockIcon} />
                        <CustomText fontFamily='Okra-Medium' color={Colors.lightText} fontSize={9} numberofLines={1}>{`${item.time} • ${item?.distance}`}</CustomText>
                    </View>
                </View>
            </ScalePress>
        )
    }

    const renderColumn = ({ item }: any) => {
        return (
            <View style={{ marginRight: 14, marginLeft: 14 }}>
                {item.map(renderCard)}
            </View>
        );
    };

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <FlatList
                horizontal
                data={pairData(recommendedListData)}
                renderItem={renderColumn}
                keyExtractor={(_, i) => i.toString()}
                showsHorizontalScrollIndicator={false}
            />
        </ScrollView>
    )
}



export default RecommendedList



