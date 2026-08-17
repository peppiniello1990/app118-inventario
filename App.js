import React, {useState} from 'react';
import {SafeAreaView, View, Text, TextInput, Pressable, ScrollView, StyleSheet, Alert} from 'react-native';
import {StatusBar} from 'expo-status-bar';

const initialProducts = [
  {id:1, name:'Fisiologica 500 ml', qty:0},
  {id:2, name:'Garze', qty:0},
  {id:3, name:'Guanti M', qty:0},
  {id:4, name:'Adrenalina', qty:0},
];

export default function App(){
  const [tab,setTab]=useState('inventario');
  const [products,setProducts]=useState(initialProducts);
  const [history,setHistory]=useState([]);
  const [newName,setNewName]=useState('');
  const [selected,setSelected]=useState(null);
  const [qty,setQty]=useState('');

  const addProduct=()=>{
    const name=newName.trim();
    if(!name) return Alert.alert('Attenzione','Inserisci il nome.');
    if(products.some(p=>p.name.toLowerCase()===name.toLowerCase()))
      return Alert.alert('Attenzione','Prodotto già presente.');
    setProducts([...products,{id:Date.now(),name,qty:0}]);
    setNewName('');
  };

  const move=(type)=>{
    const n=parseInt(qty,10);
    const p=products.find(x=>x.id===selected);
    if(!p || !n || n<1) return Alert.alert('Attenzione','Seleziona un prodotto e inserisci una quantità.');
    if(type==='scarico' && n>p.qty) return Alert.alert('Attenzione','Quantità non disponibile.');
    setProducts(products.map(x=>x.id===p.id?{...x,qty:x.qty+(type==='carico'?n:-n)}:x));
    setHistory([{type,n,name:p.name,date:new Date().toLocaleString('it-IT'),...history}]);
    setQty('');
    Alert.alert('OK','Movimento registrato.');
  };

  const productPicker=()=>{
    if(!products.length) return null;
    return <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:12}}>
      {products.map(p=><Pressable key={p.id} onPress={()=>setSelected(p.id)}
        style={[styles.chip, selected===p.id && styles.chipActive]}>
        <Text style={selected===p.id?styles.chipTextActive:styles.chipText}>{p.name}</Text>
      </Pressable>)}
    </ScrollView>
  };

  return <SafeAreaView style={styles.safe}>
    <StatusBar style="light"/>
    <View style={styles.header}><Text style={styles.headerText}>🚑 118 — Inventario</Text></View>
    <View style={styles.tabs}>
      {[
        ['inventario','📦 Inventario'],['carico','➕ Carico'],
        ['scarico','➖ Scarico'],['storico','📋 Storico']
      ].map(([id,label])=><Pressable key={id} onPress={()=>setTab(id)}
        style={[styles.tab,tab===id&&styles.tabActive]}><Text style={[styles.tabText,tab===id&&styles.tabTextActive]}>{label}</Text></Pressable>)}
    </View>

    <ScrollView contentContainerStyle={styles.content}>
      {tab==='inventario' && <>
        <Text style={styles.title}>Inventario</Text>
        {products.map(p=><View style={styles.card} key={p.id}>
          <Text style={styles.name}>{p.name}</Text><Text style={styles.qty}>{p.qty}</Text>
        </View>)}
        <View style={styles.card}>
          <Text style={styles.subtitle}>Aggiungi prodotto</Text>
          <TextInput value={newName} onChangeText={setNewName} placeholder="Nome farmaco o presidio" style={styles.input}/>
          <Pressable style={styles.primary} onPress={addProduct}><Text style={styles.primaryText}>AGGIUNGI</Text></Pressable>
        </View>
      </>}

      {(tab==='carico'||tab==='scarico') && <>
        <Text style={styles.title}>{tab==='carico'?'➕ Carico':'➖ Scarico'}</Text>
        <View style={styles.card}>
          <Text style={styles.subtitle}>Prodotto</Text>{productPicker()}
          <Text style={styles.subtitle}>Quantità</Text>
          <TextInput value={qty} onChangeText={setQty} keyboardType="number-pad" placeholder="Quantità" style={styles.input}/>
          <Pressable style={styles.primary} onPress={()=>move(tab)}>
            <Text style={styles.primaryText}>{tab==='carico'?'CONFERMA CARICO':'CONFERMA SCARICO'}</Text>
          </Pressable>
        </View>
      </>}

      {tab==='storico' && <>
        <Text style={styles.title}>Storico</Text>
        {history.length===0?<Text style={styles.empty}>Nessun movimento registrato</Text>:
          history.map((m,i)=><View style={styles.card} key={i}>
            <View style={styles.row}><Text style={styles.name}>{m.type==='carico'?`+${m.n}`:`−${m.n}`} — {m.name}</Text><Text style={styles.date}>{m.date}</Text></View>
            <Text style={styles.muted}>{m.type==='carico'?'Carico':'Scarico'}</Text>
          </View>)}
      </>}
    </ScrollView>
  </SafeAreaView>
}

const styles=StyleSheet.create({
 safe:{flex:1,backgroundColor:'#f4f5f7'},header:{backgroundColor:'#c40000',padding:18},
 headerText:{color:'#fff',fontSize:24,fontWeight:'800'},tabs:{flexDirection:'row',flexWrap:'wrap',padding:10,gap:8},
 tab:{width:'48%',padding:13,borderRadius:12,backgroundColor:'#fff',borderWidth:1,borderColor:'#ddd'},
 tabActive:{backgroundColor:'#c40000',borderColor:'#c40000'},tabText:{textAlign:'center',fontWeight:'700',fontSize:15},
 tabTextActive:{color:'#fff'},content:{padding:14},title:{fontSize:25,fontWeight:'800',marginBottom:12},
 card:{backgroundColor:'#fff',borderRadius:14,padding:15,marginBottom:11,shadowColor:'#000',shadowOpacity:.05,shadowRadius:4,elevation:1},
 name:{fontSize:17,fontWeight:'700'},qty:{fontSize:24,fontWeight:'800',marginTop:5},subtitle:{fontSize:17,fontWeight:'700',marginBottom:8},
 input:{borderWidth:1,borderColor:'#ccc',borderRadius:10,padding:13,fontSize:16,marginBottom:12},
 primary:{backgroundColor:'#c40000',padding:15,borderRadius:11},primaryText:{color:'#fff',textAlign:'center',fontWeight:'800',fontSize:16},
 chip:{paddingVertical:10,paddingHorizontal:12,borderRadius:20,backgroundColor:'#eee',marginRight:8},chipActive:{backgroundColor:'#c40000'},
 chipText:{fontWeight:'600'},chipTextActive:{fontWeight:'700',color:'#fff'},row:{flexDirection:'row',justifyContent:'space-between',gap:8},
 date:{fontSize:12,color:'#666'},muted:{fontSize:13,color:'#666',marginTop:5},empty:{textAlign:'center',color:'#777',padding:30}
});
