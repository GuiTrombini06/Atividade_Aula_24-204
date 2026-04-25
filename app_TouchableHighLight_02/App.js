import React from "react";
import {View} from "react-native"
import Cabecalho from "./src/Componentes/Cabecalho";
import Conteudo from "./src/Componentes/Conteudo";
import { estilos } from "./src/styleSheet/estilo";

function App(){
  return(
    <View style = {estilos.fundo}>
      <Cabecalho></Cabecalho>
      <Conteudo></Conteudo>

  
    </View>
  );
}

export default App;