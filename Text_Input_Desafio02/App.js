import React, {useState} from "react";
import {View, Text, TextInput} from "react-native"
import { estilos } from "./src/styleSheet/estilo";

function App(){
  

  return(
    <View style={estilos.fundo}>
      <View style={estilos.cabecalho}>
        <Text style={estilos.cabSubTitulo}> Aula 06 - Desafio 02 </Text>
        <Text style={estilos.cabTexto}>Componente TextInput</Text>
      </View>
      <View style={estilos.conteudo}>
        <Text style={estilos.paragrafo}>Verifique o Formulário abaixo:</Text>

        <TextInput style={estilos.entradaTexto} 
        placeholder="Digite seu nome" keyboardType="default" 
        autoCapitalize="characters" maxLength={30}></TextInput>

        <TextInput style={estilos.entradaTexto} 
        placeholder="Qual a sua idade?" keyboardType="number-pad" 
        maxLength={2}></TextInput>

        <TextInput style={estilos.entradaTexto}
        placeholder="CPF: 999.999.999-00" keyboardType="default" 
        editable="false"></TextInput>

        <TextInput style={estilos.entradaTexto} 
        placeholder="Digite seu e-mail" keyboardType="email-address"></TextInput>

        <TextInput style={estilos.entradaTexto} 
        placeholder="Digite seu celular:" keyboardType="phone-pad"></TextInput>

        <TextInput style={estilos.entradaTextoObservacao} 
        placeholder="Observações:" keyboardType="default" 
        maxLength={200} multiline={true}></TextInput>

        <TextInput style={estilos.entradaTexto} 
        placeholder="Digite a sua senha" keyboardType="default" 
        maxLength={5} secureTextEntry={true}></TextInput>
      </View>
    </View>
  );
}

export default App;