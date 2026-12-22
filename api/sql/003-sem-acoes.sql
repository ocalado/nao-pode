-- As cartas de ação (Dormir, Votar...) eram abstratas demais e saíram do jogo.
delete from cartas where categoria = 'Ações';
