import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function App() {

	const printData = () => {
		console.log("Hello Developers!");
	}

	return (
		<View style={{ flex:1, justifyContent:'center', alignItems: 'center' }}>
			<TouchableOpacity onPress={printData} style={{height:80, width:80, borderRadius:40, backgroundColor:'pink', justifyContent:'center', alignItems:'center'}}>
				<Icon name="home" size={50} color="#ff0000ff" />
			</TouchableOpacity>
			
		</View>
	);
}