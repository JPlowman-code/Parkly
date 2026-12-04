import React, { useMemo, useRef, useState } from 'react';
import { Alert, Linking, Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COUNCIL_CAR_PARKS } from './data/thanetCarParks';

type Kind = 'Street parking' | 'Car park' | 'Private';
type Place = { id:string; title:string; town:string; kind:Kind; latitude:number; longitude:number; note:string; source:string };
const REGION:Region={latitude:51.356,longitude:1.365,latitudeDelta:0.105,longitudeDelta:0.105};
// Town-centre discovery anchors only: not mapped bays, live spaces, or confirmed car-park entrances.
const PLACES:Place[]=[
{id:'margate',title:'Margate town centre',town:'Margate',kind:'Street parking',latitude:51.389,longitude:1.386,note:'Explore parking in this area',source:'Area anchor · demo'},
{id:'broadstairs',title:'Broadstairs town centre',town:'Broadstairs',kind:'Street parking',latitude:51.359,longitude:1.439,note:'Explore parking in this area',source:'Area anchor · demo'},
{id:'ramsgate',title:'Ramsgate town centre',town:'Ramsgate',kind:'Street parking',latitude:51.335,longitude:1.417,note:'Explore parking in this area',source:'Area anchor · demo'},
{id:'birchington',title:'Birchington village centre',town:'Birchington',kind:'Car park',latitude:51.375,longitude:1.305,note:'Explore parking in this area',source:'Area anchor · demo'},
{id:'westgate',title:'Westgate-on-Sea centre',town:'Westgate-on-Sea',kind:'Private',latitude:51.381,longitude:1.337,note:'Explore private parking opportunities',source:'Area anchor · demo'}
];
const FILTERS=['All','Street parking','Car park','Private'] as const;
export default function App(){
 const mapRef=useRef<MapView|null>(null);
 const [filter,setFilter]=useState<typeof FILTERS[number]>('All');
 const [selected,setSelected]=useState<Place|null>(PLACES[0]);
 const [userPosition,setUserPosition]=useState<{latitude:number;longitude:number}|null>(null);
 const [locating,setLocating]=useState(false);
 const visible=useMemo(()=>filter==='All'?PLACES:PLACES.filter(p=>p.kind===filter),[filter]);
 const findMe=async()=>{
  if(locating)return;
  setLocating(true);
  try{
   const permission=await Location.requestForegroundPermissionsAsync();
   if(!permission.granted){
    Alert.alert('Location not enabled','Allow Bayzelo to use your location in Settings, or keep exploring the Thanet map.');
    return;
   }
   const position=await Location.getCurrentPositionAsync({accuracy:Location.Accuracy.Balanced});
   const next={latitude:position.coords.latitude,longitude:position.coords.longitude};
   setUserPosition(next);
   setSelected(null);
   mapRef.current?.animateToRegion({...next,latitudeDelta:0.018,longitudeDelta:0.018},650);
  }catch{
   Alert.alert('Could not get your location','Please check that Location Services are enabled and try again.');
  }finally{setLocating(false);}
 };
 const openCarPark=async(name:string,town:string)=>{
  const query=encodeURIComponent(name+', '+town+', Kent, UK');
  const url=Platform.OS==='ios'?`http://maps.apple.com/?q=${query}`:`https://www.google.com/maps/search/?api=1&query=${query}`;
  try{await Linking.openURL(url)}catch{Alert.alert('Unable to open maps','Please try again.');}
 };
 const directions=async(p:Place)=>{
  const d=`${p.latitude},${p.longitude}`;
  const url=Platform.OS==='ios'? `http://maps.apple.com/?daddr=${d}`:`https://www.google.com/maps/dir/?api=1&destination=${d}`;
  try{await Linking.openURL(url)}catch{Alert.alert('Unable to open maps','Please try again.');}
 };
 return <SafeAreaView style={s.safe}><StatusBar barStyle="dark-content"/>
  <View style={s.header}><View style={s.brandRow}><View style={s.logo}><Ionicons name="navigate" size={17} color="#fff"/></View><Text style={s.brand}>Bayzelo</Text><View style={s.pilot}><View style={s.dot}/><Text style={s.pilotText}>THANET, KENT</Text></View></View><Text style={s.head}>Find your place to park.</Text><Text style={s.sub}>One map for street, public and private parking.</Text></View>
  <View style={s.mapWrap}><MapView ref={mapRef} style={StyleSheet.absoluteFill} initialRegion={REGION} showsCompass={false} toolbarEnabled={false} onPress={()=>setSelected(null)}>{filter!=='Car park'&&visible.map(p=><Marker key={p.id} coordinate={{latitude:p.latitude,longitude:p.longitude}} onPress={()=>setSelected(p)} tracksViewChanges={false}><View style={[s.pin,selected?.id===p.id&&s.pinActive]}><Ionicons name={p.kind==='Private'?'home':p.kind==='Car park'?'business':'car'} size={15} color="#fff"/></View></Marker>)}{userPosition&&<Marker coordinate={userPosition} title="Your location" description="Your device location"><View style={s.userPin}><View style={s.userPinCore}/></View></Marker>}</MapView>
   <View style={s.mapTag}><Ionicons name="map-outline" size={14} color="#294638"/><Text style={s.mapTagText}>THANET PILOT</Text></View>
   <Pressable accessibilityRole="button" accessibilityLabel="Find my location" onPress={findMe} disabled={locating} style={s.locate}><Ionicons name="locate" size={19} color="#244737"/><Text style={s.locateText}>{locating?'Locating…':'Near me'}</Text></Pressable>
  </View>
  <View style={s.panel}><View style={s.handle}/><View style={s.panelHead}><View><Text style={s.panelTitle}>Explore Thanet</Text><Text style={s.panelSub}>Area discovery prototype · not live availability</Text></View><Text style={s.count}>{filter==='Car park'?COUNCIL_CAR_PARKS.length:visible.length} {filter==='Car park'?'CAR PARKS':'AREAS'}</Text></View>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filters}>{FILTERS.map(f=><Pressable key={f} onPress={()=>{setFilter(f);setSelected(null)}} style={[s.chip,filter===f&&s.chipOn]}><Text style={[s.chipText,filter===f&&s.chipTextOn]}>{f}</Text></Pressable>)}</ScrollView>
   {filter==='Car park'?<ScrollView style={s.directory} showsVerticalScrollIndicator={false}>{COUNCIL_CAR_PARKS.map(p=><View key={p.id} style={s.parkCard}><View style={s.parkTop}><View style={s.cardIcon}><Ionicons name="business" size={18} color="#315943"/></View><View style={{flex:1}}><Text style={s.cardTitle}>{p.name}</Text><Text style={s.cardSub}>{p.town}</Text></View><Pressable onPress={()=>openCarPark(p.name,p.town)} style={s.go}><Text style={s.goText}>Map</Text><Ionicons name="open-outline" size={14} color="#fff"/></Pressable></View><View style={s.parkMeta}><Text style={s.parkStat}>{p.spaces===null?'Capacity not published':`${p.spaces} spaces`}</Text><Text style={s.parkStat}>{p.accessibleBays===null?'Accessible bays not listed':`${p.accessibleBays} accessible bays`}</Text></View><Text style={s.parkNote}>{p.headline}</Text><Text style={s.status}>Live availability unknown</Text></View>)}</ScrollView>:selected?<View style={s.card}><View style={s.cardRow}><View style={s.cardIcon}><Ionicons name="location" size={19} color="#315943"/></View><View style={{flex:1}}><Text style={s.cardTitle}>{selected.title}</Text><Text style={s.cardSub}>{selected.town} · {selected.kind}</Text></View><Pressable onPress={()=>setSelected(null)} accessibilityRole="button" accessibilityLabel="Close selected area"><Ionicons name="close" size={20} color="#78847d"/></Pressable></View><View style={s.cardBottom}><View><Text style={s.status}>Availability unknown</Text><Text style={s.source}>{selected.source}</Text></View><Pressable style={s.go} onPress={()=>directions(selected)}><Text style={s.goText}>Directions</Text><Ionicons name="open-outline" size={16} color="#fff"/></Pressable></View></View>:<View style={s.empty}><Text style={s.emptyText}>{userPosition?'Map centred on your location. Choose an area pin to explore.':'Choose an area pin to explore.'}</Text></View>}
   <Text style={s.foot}>Pins mark town-centre areas only. They do not represent individual bays, car-park entrances or confirmed vacancies. Always check signs and restrictions.</Text>
  </View>
 </SafeAreaView>
}
const s=StyleSheet.create({
safe:{flex:1,backgroundColor:'#F6F8F5'},header:{paddingHorizontal:22,paddingTop:9,paddingBottom:15},brandRow:{flexDirection:'row',alignItems:'center',gap:9},logo:{width:30,height:30,borderRadius:10,backgroundColor:'#234638',alignItems:'center',justifyContent:'center'},brand:{fontSize:17,fontWeight:'900',letterSpacing:2.5,color:'#1E332A'},pilot:{marginLeft:'auto',flexDirection:'row',alignItems:'center',gap:6,backgroundColor:'#E8F0E9',paddingHorizontal:11,paddingVertical:8,borderRadius:20},dot:{width:6,height:6,borderRadius:3,backgroundColor:'#709477'},pilotText:{fontSize:9,fontWeight:'800',letterSpacing:1,color:'#526B59'},head:{marginTop:18,fontSize:26,fontWeight:'700',letterSpacing:-.7,color:'#172820'},sub:{marginTop:5,fontSize:13,color:'#7C877F'},mapWrap:{flex:1,minHeight:250,overflow:'hidden',marginHorizontal:12,borderRadius:23,backgroundColor:'#E5EAE4'},mapTag:{position:'absolute',top:13,left:13,backgroundColor:'#fff',borderRadius:18,paddingHorizontal:11,paddingVertical:8,flexDirection:'row',alignItems:'center',gap:6},mapTagText:{fontSize:9,fontWeight:'800',letterSpacing:1,color:'#34483D'},locate:{position:'absolute',right:13,bottom:15,backgroundColor:'#fff',borderRadius:14,paddingHorizontal:13,paddingVertical:11,flexDirection:'row',alignItems:'center',gap:7,elevation:3},locateText:{fontSize:11,fontWeight:'700',color:'#244737'},pin:{width:35,height:35,borderRadius:18,backgroundColor:'#315B47',borderWidth:3,borderColor:'#fff',alignItems:'center',justifyContent:'center',elevation:4},pinActive:{backgroundColor:'#D08B45',width:40,height:40,borderRadius:20},userPin:{width:25,height:25,borderRadius:13,backgroundColor:'#DCEBFF',borderWidth:2,borderColor:'#fff',alignItems:'center',justifyContent:'center',elevation:5},userPinCore:{width:11,height:11,borderRadius:6,backgroundColor:'#2878E5'},directory:{maxHeight:240},parkCard:{backgroundColor:'#F8FAF7',borderWidth:1,borderColor:'#E9EEE8',borderRadius:15,padding:11,marginBottom:8},parkTop:{flexDirection:'row',alignItems:'center',gap:9},parkMeta:{flexDirection:'row',gap:14,marginTop:9,flexWrap:'wrap'},parkStat:{fontSize:10,fontWeight:'700',color:'#526B59'},parkNote:{fontSize:10,lineHeight:14,color:'#78847B',marginTop:7,marginBottom:4},panel:{backgroundColor:'#fff',borderTopLeftRadius:26,borderTopRightRadius:26,paddingHorizontal:20,paddingTop:10,paddingBottom:8,marginTop:12,elevation:8},handle:{alignSelf:'center',width:38,height:4,borderRadius:4,backgroundColor:'#DDE3DC',marginBottom:15},panelHead:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},panelTitle:{fontSize:18,fontWeight:'700',color:'#1D3026'},panelSub:{fontSize:10,color:'#8A948C',marginTop:3},count:{fontSize:9,fontWeight:'800',letterSpacing:.8,color:'#5B7061',backgroundColor:'#EFF3EE',paddingHorizontal:10,paddingVertical:8,borderRadius:12},filters:{gap:8,paddingVertical:14},chip:{borderWidth:1,borderColor:'#E5EAE4',borderRadius:20,paddingHorizontal:14,paddingVertical:9},chipOn:{backgroundColor:'#244737',borderColor:'#244737'},chipText:{fontSize:11,fontWeight:'600',color:'#657168'},chipTextOn:{color:'#fff'},card:{backgroundColor:'#F8FAF7',borderWidth:1,borderColor:'#E9EEE8',borderRadius:17,padding:13},cardRow:{flexDirection:'row',alignItems:'center',gap:10},cardIcon:{width:39,height:39,borderRadius:13,backgroundColor:'#E8EFE8',alignItems:'center',justifyContent:'center'},cardTitle:{fontSize:14,fontWeight:'700',color:'#20352A'},cardSub:{fontSize:10,color:'#849087',marginTop:3},cardBottom:{borderTopWidth:1,borderTopColor:'#E8EDE7',marginTop:12,paddingTop:11,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},status:{fontSize:12,fontWeight:'700',color:'#A27A4B'},source:{fontSize:9,color:'#8A948C',marginTop:3},go:{backgroundColor:'#244737',borderRadius:12,paddingHorizontal:13,paddingVertical:10,flexDirection:'row',alignItems:'center',gap:6},goText:{fontSize:11,fontWeight:'700',color:'#fff'},empty:{backgroundColor:'#F7F9F6',borderRadius:15,padding:16},emptyText:{fontSize:12,color:'#78847B'},foot:{fontSize:9,lineHeight:13,color:'#A0A8A1',textAlign:'center',paddingTop:11,paddingBottom:5}
});
