import React from "react";import {View,Text,TextInput,TouchableOpacity,ActivityIndicator,StyleSheet} from "react-native";
export const colors={ink:"#1c2940",muted:"#7d899d",primary:"#596de8",bg:"#f5f7fb",line:"#e8ecf3",green:"#25845b",orange:"#b87924",red:"#b94e47"};
export function Button({title,onPress,secondary=false,danger=false}){return <TouchableOpacity onPress={onPress} style={[s.button,secondary&&s.secondary,danger&&s.danger]}><Text style={[s.buttonText,secondary&&{color:colors.ink},danger&&{color:colors.red}]}>{title}</Text></TouchableOpacity>}
export function Field({label,...props}){return <View style={s.field}><Text style={s.label}>{label}</Text><TextInput placeholderTextColor="#a0a9b8" style={[s.input,props.multiline&&{height:90,textAlignVertical:"top"}]} {...props}/></View>}
export function Card({children}){return <View style={s.card}>{children}</View>}
export function Loading(){return <View style={{padding:35}}><ActivityIndicator color={colors.primary}/></View>}
export function ErrorText({children}){return children?<Text style={s.error}>{children}</Text>:null}
export const styles=s;
const s=StyleSheet.create({card:{backgroundColor:"#fff",borderRadius:14,padding:16,marginBottom:13,borderWidth:1,borderColor:colors.line},button:{backgroundColor:colors.primary,padding:14,borderRadius:9,alignItems:"center",marginTop:8},secondary:{backgroundColor:"#eef1f7"},danger:{backgroundColor:"#fff0ef"},buttonText:{color:"#fff",fontWeight:"700"},field:{marginBottom:13},label:{fontSize:12,fontWeight:"700",color:"#536078",marginBottom:7},input:{backgroundColor:"#fff",borderWidth:1,borderColor:colors.line,borderRadius:9,paddingHorizontal:12,paddingVertical:11,color:colors.ink},error:{color:colors.red,backgroundColor:"#fff0ef",padding:10,borderRadius:8,marginVertical:8}});
