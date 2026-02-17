const result = document.querySelector('.result');

let suaPontuacao = 0;
let pontosMaquina = 0;

const playHuman = (humanChoice) => {
    console.log(humanChoice);

    const machineChoice = playMachine();

    playGame(humanChoice, machineChoice);
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors']
    const randomNumber = Math.floor(Math.random() * 3)
    return choices[randomNumber];
}

const playGame = (humanChoice, machineChoice) => {
    if (humanChoice === machineChoice) {
        result.innerHTML = 'Empate!';
    }
    else if (
        (humanChoice === 'rock' && machineChoice === 'scissors') ||
        (humanChoice === 'paper' && machineChoice === 'rock') ||
        (humanChoice === 'scissors' && machineChoice === 'paper')
    ) {
        result.innerHTML = 'Você venceu!';
        suaPontuacao = suaPontuacao + 1;
        document.querySelector('.your-score span').innerHTML = suaPontuacao;
    }
    else {
        result.innerHTML = 'Você perdeu para a máquina!';
        pontosMaquina = pontosMaquina + 1;
        document.querySelector('.computer-score span').innerHTML = pontosMaquina;
    }
}