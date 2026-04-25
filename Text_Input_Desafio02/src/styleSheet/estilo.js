import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({

    fundo:{
        flex:1, backgroundColor:"white", padding:"20px"
    },
    cabecalho:{
        backgroundColor:"lightgray", width:"100%", flexDirection:"column",
        justifyContent:"center", alignItems:"center", borderRadius:"20px",
        flex:0.25
    },
    cabTitulo:{
        fontSize:"25px", color:"darkred"
    },
    cabSubTitulo:{
        fontSize:"30px", fontWeight:"bold"
    },
    conteudo:{
        flex:0.45, backgroundColor:"white", marginTop:"10px", marginBottom:"10px"
    },
    paragrafo:{
        marginTop:"20px", padding:"10px", fontSize:"18px"
    },
    entradaTexto:{
        height:"45px", width:"90%", borderWidth:1, borderColor:"#222", marginHorizontal:"10px",
        fontSize:"20px", padding:"10px"
    },
    entradaTextoObservacao:{
        height:"600px", width:"90%", borderWidth:1, borderColor:"#222", marginHorizontal:"10px",
        fontSize:"20px", padding:"10px"
    },
    saudacao:{
        textAlign:"center", paddingTop:"30%"
    }
});

export {estilos};