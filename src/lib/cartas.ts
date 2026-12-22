export interface Carta {
  id: string;
  palavra: string;
  proibidas: string[];
  categoria: string;
}

// Formato: 'Palavra: proibida, proibida, proibida, proibida, proibida'
const porCategoria: Record<string, string[]> = {
  Pessoas: [
    'Neymar: Santos, Barcelona, Futebol, Jogador, Seleção',
    'Pelé: Rei, Futebol, Santos, Dez, Copa',
    'Ayrton Senna: Fórmula 1, Piloto, Corrida, Carro, Capacete',
    'Anitta: Cantora, Funk, Rio, Show, Música',
    'Silvio Santos: SBT, Programa, Domingo, Dinheiro, Auditório',
    'Xuxa: Baixinhos, Rainha, Loira, Criança, Nave',
    'Santos Dumont: Avião, Voar, Inventor, 14-Bis, Paris',
    'Albert Einstein: Cientista, Física, Relatividade, Gênio, Língua',
    'Cleópatra: Egito, Rainha, Faraó, Nilo, Nariz',
    'Papai Noel: Natal, Presente, Barba, Trenó, Vermelho',
  ],
  Comida: [
    'Brigadeiro: Chocolate, Festa, Doce, Granulado, Aniversário',
    'Feijoada: Feijão, Porco, Sábado, Preto, Couve',
    'Pão de queijo: Minas, Polvilho, Assar, Café, Mineiro',
    'Coxinha: Frango, Salgado, Massa, Fritar, Festa',
    'Açaí: Roxo, Pará, Tigela, Granola, Fruta',
    'Churrasco: Carne, Brasa, Domingo, Espeto, Picanha',
    'Pizza: Queijo, Fatia, Itália, Redonda, Massa',
    'Pipoca: Cinema, Milho, Estourar, Panela, Sal',
    'Caipirinha: Limão, Cachaça, Gelo, Açúcar, Bebida',
    'Sorvete: Gelado, Casquinha, Bola, Sabor, Verão',
  ],
  Lugares: [
    'Cristo Redentor: Rio, Estátua, Braços, Corcovado, Jesus',
    'Praia: Areia, Mar, Sol, Biquíni, Onda',
    'Amazônia: Floresta, Rio, Árvore, Norte, Indígena',
    'Paris: França, Torre, Eiffel, Capital, Amor',
    'Hospital: Médico, Doente, Enfermeira, Ambulância, Cirurgia',
    'Escola: Aluno, Professor, Aula, Estudar, Recreio',
    'Aeroporto: Avião, Viagem, Mala, Voo, Embarque',
    'Supermercado: Compras, Carrinho, Caixa, Comida, Fila',
    'Academia: Musculação, Treino, Peso, Malhar, Esteira',
    'Lua: Céu, Noite, Cheia, Satélite, Astronauta',
  ],
  Animais: [
    'Girafa: Pescoço, Alto, Manchas, África, Zoológico',
    'Capivara: Roedor, Rio, Carrapato, Grande, Curitiba',
    'Pinguim: Gelo, Preto, Branco, Frio, Ave',
    'Vaca: Leite, Boi, Fazenda, Pasto, Mugir',
    'Tubarão: Mar, Dente, Barbatana, Peixe, Filme',
    'Papagaio: Falar, Verde, Pirata, Repetir, Ave',
    'Morcego: Noite, Batman, Sangue, Caverna, Vampiro',
    'Borboleta: Lagarta, Asa, Voar, Casulo, Colorida',
    'Barata: Inseto, Chinelo, Nojo, Esgoto, Voar',
    'Preguiça: Lenta, Devagar, Árvore, Sono, Garras',
  ],
  Objetos: [
    'Guarda-chuva: Molhar, Água, Abrir, Proteger, Sombrinha',
    'Geladeira: Frio, Cozinha, Comida, Gelo, Congelador',
    'Espelho: Reflexo, Vidro, Imagem, Banheiro, Quebrar',
    'Óculos: Enxergar, Lente, Grau, Olho, Armação',
    'Chinelo: Havaianas, Pé, Dedo, Praia, Calçar',
    'Travesseiro: Dormir, Cama, Cabeça, Fronha, Macio',
    'Relógio: Hora, Pulso, Ponteiro, Tempo, Minuto',
    'Celular: Telefone, Ligar, Aplicativo, Tela, Mensagem',
    'Escova de dentes: Pasta, Boca, Limpar, Banheiro, Cerdas',
    'Violão: Corda, Tocar, Música, Instrumento, Guitarra',
  ],
  Diversão: [
    'Carnaval: Samba, Fantasia, Bloco, Fevereiro, Desfile',
    'Festa junina: Quadrilha, Fogueira, São João, Caipira, Milho',
    'Titanic: Navio, Afundar, Iceberg, Jack, Filme',
    'Harry Potter: Bruxo, Varinha, Hogwarts, Óculos, Magia',
    'Homem-Aranha: Teia, Herói, Peter Parker, Escalar, Picada',
    'Turma da Mônica: Gibi, Coelho, Cebolinha, Cascão, Dentuça',
    'Novela: Globo, Capítulo, Televisão, Vilã, Ator',
    'Karaokê: Cantar, Música, Microfone, Letra, Desafinar',
    'Esconde-esconde: Contar, Procurar, Brincadeira, Achar, Criança',
    'Big Brother: Casa, Paredão, Câmera, Reality, Bial',
  ],
};

export const cartas: Carta[] = Object.entries(porCategoria).flatMap(([categoria, linhas]) =>
  linhas.map((linha) => {
    const [palavra, proibidas] = linha.split(': ');
    return { id: palavra, palavra, proibidas: proibidas.split(', '), categoria };
  }),
);
