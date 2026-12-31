import {useState} from 'react';
import {FlatList,Pressable,StyleSheet,Text,TextInput,View} from 'react-native';
import {addTask,removeTask,toggleTask,Task} from '../lib/tasks';
export default function Home(){
 const [tasks,setTasks]=useState<Task[]>([{id:'1',title:'Review pull requests',done:false}]);
 const [title,setTitle]=useState('');
 const remaining=tasks.filter(t=>!t.done).length;
 return <View style={s.wrap}><Text style={s.h}>My Tasks</Text><Text>{remaining} remaining</Text>
  <View style={s.row}><TextInput style={s.input} value={title} onChangeText={setTitle} placeholder="New task" accessibilityLabel="New task"/>
  <Pressable style={s.btn} onPress={()=>{setTasks(addTask(tasks,title));setTitle('');}}><Text style={s.btnText}>Add</Text></Pressable></View>
  <FlatList data={tasks} keyExtractor={t=>t.id} ListEmptyComponent={<Text>No tasks yet.</Text>}
   renderItem={({item})=><View style={s.item}>
    <Pressable onPress={()=>setTasks(toggleTask(tasks,item.id))}><Text style={item.done?s.done:s.title}>{item.done?'✓ ':'○ '}{item.title}</Text></Pressable>
    <Pressable onPress={()=>setTasks(removeTask(tasks,item.id))}><Text style={s.del}>Delete</Text></Pressable></View>}/></View>;}
const s=StyleSheet.create({wrap:{flex:1,padding:20,gap:12,backgroundColor:'#fff'},h:{fontSize:28,fontWeight:'700'},
 row:{flexDirection:'row',gap:8},input:{flex:1,borderWidth:1,borderColor:'#ccc',borderRadius:8,padding:10},
 btn:{backgroundColor:'#111827',borderRadius:8,paddingHorizontal:16,justifyContent:'center'},btnText:{color:'#fff',fontWeight:'600'},
 item:{flexDirection:'row',justifyContent:'space-between',paddingVertical:12,borderBottomWidth:1,borderBottomColor:'#eee'},
 title:{fontSize:16},done:{fontSize:16,textDecorationLine:'line-through',color:'#888'},del:{color:'#b42318'}});
