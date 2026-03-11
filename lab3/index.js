document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('gameBtn').addEventListener('click', startMarioGame);

    const GAME_CONFIG = {
        MIN_JUMP: 1,
        MAX_JUMP: 10,
        COIN_REWARDS: {
            PIPE: 5,
            BRICK: 3,
            LAVA_CROSS: 10,
            TURTLE: 2,
            TREASURE: 20
        },
        SCORE_REWARDS: {
            PIPE: 100,
            BRICK: 50,
            LAVA_CROSS: 150,
            TURTLE: 30,
            TREASURE: 100,
            WIN: 500
        }
    };

    function getValidChoice(message, validOptions) {
        while (true) {
            let choice = prompt(message);
            if (choice === null) return null;
            choice = choice.trim();
            if (choice === '') {
                alert('Пустой ввод! Пожалуйста, введите ' + validOptions.join(', '));
                continue;
            }
            if (validOptions.includes(choice)) return choice;
            alert('Неверное число! Введите ' + validOptions.join(', '));
        }
    }

    function getNumberInRange(message, min, max) {
        while (true) {
            let input = prompt(message);
            if (input === null) return null;
            input = input.trim();
            if (input === '') {
                alert('Пустой ввод! Пожалуйста, введите число от ' + min + ' до ' + max);
                continue;
            }
            let number = Number(input);
            if (isNaN(number)) {
                alert('Это не число! Введите число от ' + min + ' до ' + max);
                continue;
            }
            if (number < min || number > max) {
                alert('Число должно быть от ' + min + ' до ' + max);
                continue;
            }
            return number;
        }
    }

    function getPlayerName() {
        let name = prompt('СУПЕР МАРИО: Спасение принцессы\n\nВведите ваше имя:', 'Марио');
        if (name === null) {
            alert('Игра отменена. Принцесса ждёт своего героя!');
            return null;
        }
        name = name.trim();
        return name === '' ? 'Марио' : name;
    }

    function initializeGame(playerName) {
        return {
            playerName: playerName,
            lives: 3,
            coins: 0,
            powerUp: false,
            score: 0,
            won: false
        };
    }

    function isAlive(state) {
        return state.lives > 0;
    }

    function playLevel1(state) {
        alert(`\nУРОВЕНЬ 1: Грибное королевство\n\nЖизней: ${state.lives}\nМонет: ${state.coins}\nСупер-сила: ${state.powerUp ? 'ЕСТЬ' : 'НЕТ'}`);
        
        let choice = getValidChoice(
            'Ты видишь зелёную трубу. Что будешь делать?\n\n1 - Прыгнуть в трубу\n2 - Обойти стороной\n3 - Ударить кирпич сверху\n\nВведите номер (1-3):',
            ['1', '2', '3']
        );
        
        if (choice === null) {
            alert('Ты замешкался! Игра продолжается с текущим состоянием.');
            return state;
        }
        
        switch(choice) {
            case '1':
                alert('Отлично! Ты нашёл огненный цветок! Теперь у тебя есть супер-сила!');
                state.powerUp = true;
                state.coins += GAME_CONFIG.COIN_REWARDS.PIPE;
                state.score += GAME_CONFIG.SCORE_REWARDS.PIPE;
                break;
            case '2':
                alert('Осторожно! Сзади подкрался Гумба и укусил тебя!');
                state.lives--;
                break;
            case '3':
                alert('Из кирпича выпали монеты! +3 монеты');
                state.coins += GAME_CONFIG.COIN_REWARDS.BRICK;
                state.score += GAME_CONFIG.SCORE_REWARDS.BRICK;
                break;
        }
        return state;
    }

    function playLevel2(state) {
        alert(`\nУРОВЕНЬ 2: Подземелье\n\nЖизней: ${state.lives}\nМонет: ${state.coins}\nСупер-сила: ${state.powerUp ? 'ЕСТЬ' : 'НЕТ'}`);
        
        let choice = confirm('Ты видишь пропасть с лавой!\n\nOK - Перепрыгнуть\nCancel - Искать другой путь');
        
        if (choice) {
            if (state.powerUp) {
                alert('Благодаря супер-силе ты легко перепрыгнул пропасть!\n+10 монет');
                state.coins += GAME_CONFIG.COIN_REWARDS.LAVA_CROSS;
                state.score += GAME_CONFIG.SCORE_REWARDS.LAVA_CROSS;
            } else {
                let jumpNum = getNumberInRange(
                    'Нужно точно рассчитать прыжок!\n\nВведите число от 1 до 10:',
                    GAME_CONFIG.MIN_JUMP,
                    GAME_CONFIG.MAX_JUMP
                );
                if (jumpNum === null) {
                    alert('Ты не решился прыгнуть и пошел искать другой путь...');
                    state.coins += GAME_CONFIG.COIN_REWARDS.TURTLE;
                    state.score += GAME_CONFIG.SCORE_REWARDS.TURTLE;
                } else if (jumpNum >= 7) {
                    alert('Отличный прыжок! Ты перепрыгнул пропасть!\n+10 монет');
                    state.coins += GAME_CONFIG.COIN_REWARDS.LAVA_CROSS;
                    state.score += GAME_CONFIG.SCORE_REWARDS.LAVA_CROSS;
                } else {
                    alert('Ты чуть не упал, но уцепился за край!\nПовезло...');
                    state.score += GAME_CONFIG.SCORE_REWARDS.TURTLE;
                }
            }
        } else {
            alert('Ты нашёл черепашку и поехал на ней!\nБезопасно, но медленно...\n+2 монеты');
            state.coins += GAME_CONFIG.COIN_REWARDS.TURTLE;
            state.score += GAME_CONFIG.SCORE_REWARDS.TURTLE;
        }
        return state;
    }

    function playLevel3(state) {
        alert(`\nУРОВЕНЬ 3: Замок Боузера\n\nЖизней: ${state.lives}\nМонет: ${state.coins}\nОчков: ${state.score}`);
        
        let choice = getValidChoice(
            'Ты встретил Боузера!\n\nКак будешь сражаться?\n\n1 - Прыгнуть на голову\n2 - Огненный шар (нужна супер-сила)\n3 - Собрать все монеты и убежать\n\nВведите номер (1-3):',
            ['1', '2', '3']
        );
        
        if (choice === null) {
            alert('Ты растерялся в решающий момент! Боузер атакует первым!');
            state.lives--;
            return state;
        }
        
        switch(choice) {
            case '1':
                if (state.powerUp) {
                    alert('Победа!\n\nТы прыгнул на голову Боузера и спас принцессу Пич!\n+500 очков');
                    state.won = true;
                    state.score += GAME_CONFIG.SCORE_REWARDS.WIN;
                } else {
                    alert('Боузер слишком большой! Ты ушибся и потерял жизнь.');
                    state.lives--;
                    if (state.lives > 0) {
                        alert('Но ты не сдаёшься! Принцесса верит в тебя!');
                    }
                }
                break;
            case '2':
                if (state.powerUp) {
                    alert('Победа!\n\nОгненный шар отправил Боузера в нокаут!\n+500 очков');
                    state.won = true;
                    state.score += GAME_CONFIG.SCORE_REWARDS.WIN;
                } else {
                    alert('У тебя нет супер-силы! Огненный шар не сработал.\n\nБоузер уничтожил тебя!');
                    state.lives = 0;
                }
                break;
            case '3':
                alert('ТЫ СОБРАЛ СОКРОВИЩА И УБЕЖАЛ...\n\nНАСТОЯЩИЙ ТРУС!');
                state.coins += GAME_CONFIG.COIN_REWARDS.TREASURE;
                state.score += GAME_CONFIG.SCORE_REWARDS.TREASURE;
                return state;
        }
        return state;
    }

    function showGameResults(state) {
        let result = `ИТОГИ ИГРЫ\n\n${state.playerName}, ты завершил приключение!\n\n`;
        result += `Жизней осталось: ${state.lives}\n`;
        result += `Монет собрано: ${state.coins}\n`;
        result += `Всего очков: ${state.score}\n\n`;
        
        if (state.lives <= 0) {
            result += 'ИГРА ОКОНЧЕНА\n\nПринцесса не спасена...\n\nПопробуй ещё раз!';
        } else if (state.won) {
            result += 'ПОЗДРАВЛЯЕМ!\n\nТЫ СПАС ПРИНЦЕССУ ПИЧ!\n\nТЫ НАСТОЯЩИЙ ГЕРОЙ!';
        } else {
            result += 'Хорошая попытка!\n\nПопробуй ещё раз и спаси принцессу!';
        }
        alert(result);
    }

    function askPlayAgain(playerName) {
        let playAgain = confirm('Хочешь сыграть ещё раз?');
        if (playAgain) {
            window.location.href = window.location.origin + window.location.pathname;
}
         else {
            alert('Спасибо за игру, ' + playerName + '!\n\nДо новых встреч в мире Марио!');
        }
    }

    function playFullGame(initialState) {
        let gameState = { ...initialState };
        
        gameState = playLevel1(gameState);
        if (!isAlive(gameState)) {
            showGameResults(gameState);
            askPlayAgain(gameState.playerName);
            return;
        }
        
        gameState = playLevel2(gameState);
        if (!isAlive(gameState)) {
            showGameResults(gameState);
            askPlayAgain(gameState.playerName);
            return;
        }
        
        gameState = playLevel3(gameState);
        showGameResults(gameState);
        askPlayAgain(gameState.playerName);
    }

    function startMarioGame() {
        let playerName = getPlayerName();
        if (playerName === null) return;
        
        alert(`Привет, ${playerName}!\n\nТвоя миссия: спасти принцессу Пич из замка Боузера!`);
        
        let startGame = confirm('ПРАВИЛА ИГРЫ:\n\n3 уровня сложности\n3 жизни\nСобирай монеты\nИщи супер-грибы\n\nНачать приключение?');
        if (!startGame) {
            alert('Жаль! Принцесса останется в замке...');
            return;
        }
        
        let initialState = initializeGame(playerName);
        playFullGame(initialState);
    }
});