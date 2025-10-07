import { View, Text, TouchableOpacity, TextInput, Alert, Linking } from "react-native";
import { useState, useEffect } from "react";
import { styles } from "./styles.ts";
import { toRoman } from "./toRoman.ts";


export default function MelhorGui() {
    const [senha, setSenha] = useState<string>("");
    const [mensagem, setMensagem] = useState<string>("Digite sua senha");
    const [podeApagar, setPodeApagar] = useState<boolean>(true);
    const [telaEspecial, setTelaEspecial] = useState<number>(0);
    const [entrar, setEntrar] = useState<boolean>(false);
    const [timer, setTimer] = useState<boolean>(true);

    const dataAtual = new Date();
    const diaDeHoje = dataAtual.getDate();
    //console.log("Dia de hoje (número): ", diaDeHoje);
    //console.log("Data completa: ", dataAtual);
    const emRomano = toRoman(diaDeHoje);

    const partidosPoliticos = [15, 13, 11, 25, 45, 12, 44, 22, 20, 40, 10, 55, 23, 65, 77, 43, 50, 70, 36, 36, 27, 28, 30, 18, 35, 16, 21, 80, 29];

    //console.log(partidosPoliticos.includes(13))
    //console.log("Dia de hoje: ", emRomano); // ex: 1  (se for 01/10/2025)

    useEffect(()=>{
        setInterval(() => {
            setTimer((prev) => !prev);
        }, 1250);
    },[])

    useEffect(() => {
        setEntrar(false);
        if (senha.toLowerCase().includes("ç")) {
            setPodeApagar(false);
            setSenha("");
            Alert.alert(
                "Não gosto de Ç",
                "",
                [
                    { text: "Entendi", style: "cancel" },
                ],
                { cancelable: true }
            )

            return
        }

        setMensagem('');
        setTelaEspecial(0);
        if (senha.length == 0) {
            setMensagem("Digite sua senha");
            return
        };
        //console.log("Senha Atual: ", senha);
        //console.log("Tamanho: ", senha.length)
        //console.log("Tem partido? :", partidosPoliticos.some(num => senha.includes(num.toString())))

        if (senha.length < 5) {
            setMensagem("Sua senha deve conter pelo menos 5 caracteres")
            return
        }

        if (!(/[A-Z]/.test(senha))) {
            setMensagem("Sua senha deve conter pelo menos uma letra maiúscula");
            return
        }

        if (!/[^A-Za-zÀ-ÖØ-öø-ÿ0-9\s]/.test(senha)) {
            setMensagem("Sua senha deve conter pelo menos um caractere especial");
            return
        }

        if (!senha.includes(`${emRomano}`)) {
            setTelaEspecial(1);
            setMensagem("Sua senha deve conter o dia atual em numeros romanos");
            return
        }

        if (!senha.includes("🦄")) {
            setMensagem("Sua senha deve conter um emoji de unicórnio. (Emoji = 2 chars)");
            return
        }

        if (!senha.toLowerCase().includes("vinicius")) {
            setMensagem("Sua senha deve conter o nome do criador deste app");
            return
        }

        if (!todasConsoantesMaiusculas(senha)) {
            setMensagem("Todas as consoantes devem ser maiúsculas");
            return
        }

        if (!senha.includes(`${senha.length}`)) {
            setMensagem("Sua senha deve conter o número de caracteres que ela possui");
            return
        }

        if (partidosPoliticos.some(num => senha.includes(num.toString()))) {
            setMensagem("Sua senha não pode conter números de partidos políticos brasileiros");
            return
        }


        setEntrar(true);
    }, [senha]);

    const handleChange = (novoValor: string) => {
        // Só atualiza se o novo valor for maior que o atual (não apagar)
        if (novoValor.length >= senha.length || podeApagar) {
            setSenha(novoValor);
        }
    };

    const todasConsoantesMaiusculas = (senha: string) => {
        // Remove tudo que não é letra
        const apenasLetras = senha.replace(/[^a-zA-Z]/g, "");

        // Para cada letra, se for consoante, verifica se é maiúscula
        for (let char of apenasLetras) {
            if (!/[AEIOUaeiou]/.test(char)) { // se for consoante
                if (char !== char.toUpperCase()) {
                    return false; // encontrou consoante minúscula
                }
            }
        }
        return true; // todas consoantes estão maiúsculas
    };

    return (
        <View style={styles.fundo}>
            <Text style={styles.fontes} >Melhor GUI da história!</Text>

            <Text style={styles.fontes} >{mensagem}</Text>
            <TextInput
                style={styles.fontes}
                value={senha}
                onChangeText={handleChange}
                placeholder="Senha"
                placeholderTextColor="gray"
            ></TextInput>

            {telaEspecial == 1 &&
                <View>
                    <TouchableOpacity onPress={() => {
                        Linking.openURL("https://pt.wikipedia.org/wiki/Numeração_romana");
                    }} >
                        <Text style={styles.fontes}>Você não sabe números romanos?</Text>
                    </TouchableOpacity>
                </View>
            }

            {
                entrar && timer &&
                <View>
                    <TouchableOpacity style={styles.apagarGigante}  onPress={() => {
                        setSenha("");
                    }}>
                        <Text style={{color: "lightgreen"}}>Apagar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.entrarPequeno}  onPress={() => {
                    }}>
                        <Text style={{color: "pink"}}>Entrar</Text>
                    </TouchableOpacity>
                </View>
            }
        </View>
    )
}