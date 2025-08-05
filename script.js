// Seleciona os elementos do formulário
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

// Seleciona os elementos da lista
const expenseList = document.querySelector('ul');
const expenseTotal = document.querySelector('aside header h2');
const expenseQuantity = document.querySelector('aside header p span');


// Formata o valor do input para aceitar somente números
amount.oninput = () => {
  let value = amount.value.replace(/\D/g, '');
  value = Number(value) / 100;
  amount.value = formatCurrencyBRL(value);
}

// Formata valor para moeda BRL
function formatCurrencyBRL(value) {
  value = value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
  return value
}

// Captura o evento de submit do formulário
form.onsubmit = (event) => {
  event.preventDefault();

  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }

  expenseAdd(newExpense);
}

// Função para adicionar despesa na lista
function expenseAdd(newExpense) {
  try {
    const expenseItem = document.createElement('li');
    expenseItem.classList.add('expense');


    // Cria ícone
    const expenseIcon = document.createElement('img')
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
    expenseIcon.setAttribute("alt", newExpense.category_name);

    // Cria info da despesa
    const expenseInfo = document.createElement('div');
    expenseInfo.classList.add('expense-info');

    // Cria nome da despesa
    const expenseName = document.createElement('strong');
    expenseName.textContent = newExpense.expense;

    // Cria categoria da despesa
    const expenseCategory = document.createElement('span');
    expenseCategory.textContent = newExpense.category_name;

    // Adiciona nome e categoria na div das informações da despesa
    expenseInfo.append(expenseName, expenseCategory);

    // Cria valor da despesa
    const expenseAmount = document.createElement('span');
    expenseAmount.classList.add('expense-amount');
    expenseAmount.innerHTML = `<small>R$</small> ${newExpense.amount.toUpperCase().replace('R$', '')}`;

    // Cria ícone de remover
    const removeIcon = document.createElement('img');
    removeIcon.classList.add('remove-icon');
    removeIcon.setAttribute("src", "img/remove.svg");
    removeIcon.setAttribute("alt", "Remover despesa");

    // Adiciona as informações no item
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

    // Adiciona o item a lista
    expenseList.append(expenseItem);

    // Limpa o formulário para adicionar um novo item
    formClear();

    // Atualiza os totais
    updateTotals();


  } catch (error) {
    alert('Erro ao adicionar despesa');
    console.log(error);
  }
}

// Atualizar os totais da despesas
function updateTotals() {
  try {
    // Recupera todos os items de despesa (li) da lista (ul)
    const items = expenseList.children;

    // Atualiza a quantidade de itens da lista
    expenseQuantity.textContent = `${items.length} ${items.length > 1 ? 'despesas' : 'despesa'}`;

    // Variável para incrementar o total
    let total = 0;

    // Percorre cada item (li) da lista (ul)
    for (let item = 0; item < items.length; item++) {
      const itemAmount = items[item].querySelector('.expense-amount');

      // Remover caracteres não numéricos e converter vírgula para ponto
      let value = itemAmount.textContent.replace(/[^\d,]/g, '').replace(',', '.');

      // Converter o valor para float
      value = parseFloat(value);

      // Verificar se o valor é um número válido antes de somar
      if (isNaN(value)) {
        return alert("Não foi possível calcular o total. O valor não parece ser um número.");
      }

      // Incrementar o valor total
      total += Number(value);
    }

    // Cria a span para adicionar o R$ formatado
    const symbolBrl = document.createElement('small');
    symbolBrl.textContent = 'R$';

    // Formata o valor e remove o símbolo R$ que será exibido pela small com eu estilo customizado
    total = formatCurrencyBRL(total).toUpperCase().replace('R$', '');

    // Limpa o conteúdo do elemento
    expenseTotal.innerHTML = '';

    // Adiciona o símbolo e o total formatado
    expenseTotal.append(symbolBrl, total);

  } catch (error) {
    console.log(error);
    alert('Erro ao atualizar totais');
  }
}

// Evento que captura o clique nos itens da lista
expenseList.addEventListener('click', function (event) {
  // Verifica se o elemento clicado é o ícone de remover
  if (event.target.classList.contains('remove-icon')) {
    // Obtem a li pai do elemento clicado
    const item = event.target.closest('.expense');

    // Remove o item da lista
    item.remove();
  }

  // Atualiza os totais
  updateTotals();
})

function formClear() {
  // Limpa os inputs do formulário
  expense.value = '';
  category.value = '';
  amount.value = '';

  // Coloca o foco no input de amount
  expense.focus();
}