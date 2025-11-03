import { Heading, Text, Box, Image } from "@gluestack-ui/themed";
import { ScrollView } from "react-native"; // ✅ pakai ScrollView bawaan react-native
import { Header } from "../components";
import { useLocalSearchParams } from "expo-router";

const NewsDetail = () => {
  const params = useLocalSearchParams();

  return (
    <>
      <Header title="News" withBack />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ backgroundColor: "white" }}
      >
        {params.image && (
          <Image
            source={{ uri: params.image }}
            alt="News Image"
            w="$full"
            h={220}
            resizeMode="cover"
          />
        )}

        <Box p="$4">
          {params.date && (
            <Text color="$coolGray500" fontSize="$xs" mb="$2">
              {params.date}
            </Text>
          )}

          {params.title && (
            <Heading
              color="$trueGray900"
              fontSize="$lg"
              fontWeight="$bold"
              mb="$3"
              lineHeight="$xl"
              textAlign="justify"
            >
              {params.title}
            </Heading>
          )}

          {params.content && (
            <Text
              color="$coolGray800"
              textAlign="justify"
              lineHeight="$md"
              fontSize="$sm"
            >
              {params.content}
            </Text>
          )}
        </Box>
      </ScrollView>
    </>
  );
};

export default NewsDetail;
