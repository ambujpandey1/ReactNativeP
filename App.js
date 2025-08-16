import { StyleSheet, Text, View } from "react-native";
import Basic from "./teutorial/1-basic/Basic";
import State from "./teutorial/2-state/State";
import Props from "./teutorial/2-state/Props";
import StyleB from "./teutorial/3-style/StyleB";
import SinleApi from "./teutorial/4-api/get/SinleApi";
import ListApiData from "./teutorial/4-api/get/ListApiData";
import FlateApiData from "./teutorial/4-api/get/FlateApiData";
import PostData from "./teutorial/4-api/server/post/PostData";
import InputForm from "./teutorial/4-api/server/formData/InputForm";
import FormValidation from "./teutorial/4-api/server/formData/FormValidation";
import GetFormData from "./teutorial/4-api/server/formData/GetFormData";
import CompleteForm from "./teutorial/4-api/server/completeForm/CompleteForm";
import SearchData from "./teutorial/4-api/server/searchData/SearchData";

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      {/* <Basic /> */}
      {/* <State/> */}
      {/* <Props name='Ambuj' age={21} /> */}
      {/* <StyleB/> */}
      {/* <SinleApi/> */}
      {/* <ListApiData/> */}
      {/* <FlateApiData/> */}
      {/* <PostData/> */}
      {/* <InputForm /> */}
      {/* <FormValidation /> */}
      {/* <GetFormData /> */}
      {/* <CompleteForm /> */}
      <SearchData />
      {/* <Text >Ambuj Pandey</Text> */}
    </View>
  );
}
