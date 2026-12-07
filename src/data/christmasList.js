import { useState } from "react"; 
import reactLogo from "../assets/react.svg";
import ButtonComponent from "../components/ButtonComponent";

export const PRENDAS_NATAL = {
    rachel: [
        {
            id: "perfume-mae",
            image: reactLogo,
            title: "Perfume para a mãe",
            destinatario: "Mãe",
            description: "Perfume feminino com notas florais, 50 ml.",
            price: 59.9,
            loja: "Perfumes & Companhia",
            link: "https://www.perfumesecompanhia.pt",
        },
        {
            id: "instax-sobrinho",
            image: reactLogo,
            title: "Máquina Instax Mini 12",
            destinatario: "Sobrinho",
            description: "Máquina fotográfica instantânea fácil de usar.",
            price: 89.99,
            loja: "Worten",
            link: "https://www.worten.pt",
        },
    ],

    mario: [
        {
            id: "bilhete-sporting",
            image: reactLogo,
            title: "Bilhete para o Sporting",
            destinatario: "Irmão",
            description: "Bilhete para um jogo em casa.",
            price: 30,
            loja: "Sporting CP Bilheteira",
            link: "https://www.sporting.pt",
        },
    ],
    luna: [], // sem prendas, para testares a mensagem
};