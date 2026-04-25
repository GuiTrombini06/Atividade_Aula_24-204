import React, {useState} from "react";
import {Image, Text,TouchableOpacity, View} from "react-native"
import { estilos } from "./src/styleSheet/estilo";

function App(){
  let ArrayFrases = [
  "Grandes mudanças começam com pequenas decisões.",
  "A sorte favorece quem não desiste.",
  "Um novo caminho se abre quando você dá o primeiro passo.",
  "O esforço de hoje é o sucesso de amanhã.",
  "Boas oportunidades aparecem para quem está preparado.",
  "A paciência transforma o difícil em possível.",
  "Confie no seu processo.",
  "Algo inesperado trará alegria em breve.",
  "Seu talento vai te levar mais longe do que imagina.",
  "Hoje é um bom dia para começar algo novo.",
  "Pequenos gestos geram grandes resultados.",
  "A coragem abre portas que o medo fecha.",
  "Você está mais perto do que pensa.",
  "A persistência vence o talento quando o talento desiste.",
  "Uma boa notícia chegará no momento certo.",
  "O sucesso gosta de quem insiste.",
  "Seu futuro agradece o que você faz hoje.",
  "Um desafio trará uma oportunidade escondida.",
  "Acredite: algo bom está a caminho.",
  "Sua determinação fará a diferença."
];

  const [textoBotao, setTextoBotao] = useState("Quebrar Biscoito...");
  const [imgBiscoito, setImgBiscoito] = useState(require('./src/img/BS02_biscoito.png'));
  const [textoFrase, setTextoFrase] = useState("TIRE SUA SORTE")

  function alteraStatusBiscoito(){
    let numFrase;
    if (textoBotao == "Quebrar Biscoito..."){
      numFrase = Math.floor(Math.random() * ArrayFrases.length);
      setTextoFrase(ArrayFrases[numFrase]);
      setTextoBotao('Nova Tentativa');
      setImgBiscoito(require('./src/img/BS01_biscoitoAberto.png'));
    }else{
      setTextoBotao("Quebrar Biscoito...");
      setImgBiscoito(require('./src/img/BS02_biscoito.png'));
      setTextoFrase("TIRE SUA SORTE");
    }

  }
    

  return(
    <View style={estilos.areaFundo}>
      <View style={estilos.areaTitulo}>
        <Text style={estilos.titulo}>App Biscoito da Sorte</Text>
      </View>
      <View style={estilos.areaImg}>
        <Image source={imgBiscoito} style={estilos.img}></Image>
      </View>
      <View>
        <Text style={estilos.textoFrase}>{textoFrase}</Text>
        <TouchableOpacity  onPress={alteraStatusBiscoito} style={estilos.botao}>
          <View style={estilos.areaBotao}>
            <Image source={require('./src/img/BS03_Btn_icone_01.png')}
            style={{marginRight:20, width: 40, height:40}}></Image>
            <Text style={estilos.textoBotao}>{textoBotao}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default App;