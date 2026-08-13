const botoesOpcao = document.querySelectorAll('.botao-opcao');
const secoesUser = document.querySelectorAll('.informacoes-pessoais > section');

function mostrarSecao(alvo) {
    secoesUser.forEach(function(secao) {
        secao.style.display = secao.classList.contains(alvo) ? 'flex' : 'none';
    });
}

botoesOpcao.forEach(function(botao) {
    botao.addEventListener('click', function() {
        botoesOpcao.forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');

        if (botao.dataset.target) {
            mostrarSecao(botao.dataset.target);
        }
    });
});

mostrarSecao(document.querySelector('.botao-opcao.ativo').dataset.target);

const formCadastro = document.getElementById('formCadastro');
const botaoEditarCadastro = document.getElementById('botaoEditarCadastro');

botaoEditarCadastro.addEventListener('click', function() {
    const camposCadastro = formCadastro.querySelectorAll('input');
    const emEdicao = botaoEditarCadastro.textContent.trim() === 'SALVAR ALTERAÇÕES';

    if (emEdicao) {
        camposCadastro.forEach(campo => campo.disabled = true);
        botaoEditarCadastro.textContent = 'EDITAR CADASTRO';

        const modalCadastroSalvo = new bootstrap.Modal(document.getElementById('modalCadastroSalvo'));
        modalCadastroSalvo.show();
    } else {
        camposCadastro.forEach(campo => campo.disabled = false);
        botaoEditarCadastro.textContent = 'SALVAR ALTERAÇÕES';
        camposCadastro[0].focus();
    }
});

const botaoMudarPlano = document.getElementById('botaoMudarPlano');
const planosDisponiveis = document.getElementById('planosDisponiveis');
const botoesSelecionarPlano = document.querySelectorAll('.botao-selecionar-plano');
const textoModalMudarPlano = document.getElementById('textoModalMudarPlano');
const botaoConfirmarMudancaPlano = document.getElementById('botaoConfirmarMudancaPlano');
const planoAtualNome = document.getElementById('planoAtualNome');
const planoAtualValor = document.getElementById('planoAtualValor');
const modalMudarPlano = new bootstrap.Modal(document.getElementById('modalMudarPlano'));

let planoSelecionado = null;
let valorSelecionado = null;

botaoMudarPlano.addEventListener('click', function() {
    const exibindo = planosDisponiveis.style.display === 'flex';

    planosDisponiveis.style.display = exibindo ? 'none' : 'flex';
    botaoMudarPlano.textContent = exibindo ? 'MUDAR DE PLANO' : 'CANCELAR';
});

botoesSelecionarPlano.forEach(function(botao) {
    botao.addEventListener('click', function() {
        planoSelecionado = botao.dataset.plano;
        valorSelecionado = botao.dataset.valor;

        textoModalMudarPlano.textContent = 'DESEJA MUDAR PARA O PLANO ' + planoSelecionado.toUpperCase() + '?';
        modalMudarPlano.show();
    });
});

botaoConfirmarMudancaPlano.addEventListener('click', function() {
    planoAtualNome.textContent = planoSelecionado;
    planoAtualValor.innerHTML = '<strong>R$ </strong>' + valorSelecionado;

    planosDisponiveis.style.display = 'none';
    botaoMudarPlano.textContent = 'MUDAR DE PLANO';

    modalMudarPlano.hide();
});

const botaoPagarFatura = document.getElementById('botaoPagarFatura');
const modalBoletoEnviado = new bootstrap.Modal(document.getElementById('modalBoletoEnviado'));

botaoPagarFatura.addEventListener('click', function() {
    modalBoletoEnviado.show();
});

const exerciciosPorTreino = {
    A: [
        { exercicio: 'Supino reto', repeticoes: '4x10', maquina: 'Máquina de supino' },
        { exercicio: 'Crucifixo', repeticoes: '3x12', maquina: 'Peck deck' },
        { exercicio: 'Tríceps na polia', repeticoes: '3x15', maquina: 'Polia alta' },
        { exercicio: 'Tríceps testa', repeticoes: '3x12', maquina: 'Barra EZ' }
    ],
    B: [
        { exercicio: 'Puxada frente', repeticoes: '4x10', maquina: 'Polia alta (pulldown)' },
        { exercicio: 'Remada baixa', repeticoes: '3x12', maquina: 'Máquina de remada' },
        { exercicio: 'Rosca direta', repeticoes: '3x12', maquina: 'Barra reta' },
        { exercicio: 'Rosca alternada', repeticoes: '3x12', maquina: 'Halteres' }
    ],
    C: [
        { exercicio: 'Agachamento', repeticoes: '4x10', maquina: 'Smith machine' },
        { exercicio: 'Leg press', repeticoes: '4x12', maquina: 'Leg press 45°' },
        { exercicio: 'Cadeira extensora', repeticoes: '3x15', maquina: 'Cadeira extensora' },
        { exercicio: 'Desenvolvimento', repeticoes: '3x12', maquina: 'Máquina de desenvolvimento' }
    ]
};

const botoesVerTreino = document.querySelectorAll('.botao-ver-treino');
const tituloModalVerTreino = document.getElementById('tituloModalVerTreino');
const corpoModalVerTreino = document.getElementById('corpoModalVerTreino');
const modalVerTreino = new bootstrap.Modal(document.getElementById('modalVerTreino'));

botoesVerTreino.forEach(function(botao) {
    botao.addEventListener('click', function() {
        const treino = botao.dataset.treino;
        const exercicios = exerciciosPorTreino[treino];

        tituloModalVerTreino.textContent = 'Treino ' + treino;
        corpoModalVerTreino.innerHTML = exercicios.map(function(item) {
            return '<tr><td>' + item.exercicio + '</td><td>' + item.repeticoes + '</td><td>' + item.maquina + '</td></tr>';
        }).join('');

        modalVerTreino.show();
    });
});