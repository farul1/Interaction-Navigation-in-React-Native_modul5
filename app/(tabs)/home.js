import {
  Box,
  Image,
  Heading,
  Text,
  VStack,
  HStack,
  ScrollView,
  FlatList,
} from "@gluestack-ui/themed";
import { Header } from "../../components";
import { Link } from "expo-router";
import { TouchableOpacity } from "react-native";
import datas from "../../datas";

const Home = () => {
  const renderItem = ({ item }) => (
    <Link
      href={{
        pathname: "/news-detail",
        params: item,
      }}
      asChild
    >
      <TouchableOpacity activeOpacity={0.7}>
        <HStack
          space="md"
          alignItems="center"
          borderBottomWidth={1}
          borderColor="$coolGray300"
          px="$4"
          py="$3"
        >
          <Image
            source={{ uri: item.image }}
            alt="News Thumbnail"
            w={100}
            h={80}
            borderRadius="$sm"
          />
          <VStack flex={1}>
            <Text color="$coolGray500" fontSize="$xs" mb="$1">
              {item.date}
            </Text>
            <Heading fontSize="$sm" lineHeight="$md" numberOfLines={2}>
              {item.title}
            </Heading>
          </VStack>
        </HStack>
      </TouchableOpacity>
    </Link>
  );

  return (
    <>
      {/* Header */}
      <Header title="News" />
      <Box bg="$red700" pb="$4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {datas.slice(0, 2).map((item, index) => (
            <Link
              key={index}
              href={{
                pathname: "/news-detail",
                params: item,
              }}
              asChild
            >
              <TouchableOpacity activeOpacity={0.8}>
                <Box
                  w={280}
                  ml={index === 0 ? "$4" : "$2"}
                  mr="$2"
                  borderRadius="$md"
                  overflow="hidden"
                  bg="$red600"
                >
                  <Image
                    source={{ uri: item.image }}
                    alt="Headline"
                    w="$full"
                    h={160}
                  />
                  <Box p="$3">
                    <Text color="$textLight300" fontSize="$xs" mb="$1">
                      {item.date}
                    </Text>
                    <Heading
                      color="$white"
                      fontSize="$sm"
                      lineHeight="$md"
                      numberOfLines={2}
                    >
                      {item.title}
                    </Heading>
                  </Box>
                </Box>
              </TouchableOpacity>
            </Link>
          ))}
        </ScrollView>
      </Box>

      <Box flex={1} bg="$white">
        <FlatList
          data={datas.slice(2)} 
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
        />
      </Box>
    </>
  );
};

export default Home;
