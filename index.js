const Usuario = require('./class/Usuario')
const Cliente = require('./class/Cliente')
const Administrador = require('./class/Administrador')
const Produto = require('./class/Produto')
const Pedido = require('./class/Pedido')

const user = new Usuario('Ren', 16)
const admin = new Administrador('Rosi', 20)
const cust = new Cliente('Everson', 34)

const p1 = new Produto('short', 200.00, 12000)
const p2 = new Produto('camisa', 29.00, 5000)

user.acessoPainel()
console.log('=====================================')

admin.adicionarProduto(p1)
admin.adicionarProduto(p2)
console.log(admin.acessoPainel())
console.log('Produtos cadastrados pelo Administrador:')
console.log(admin.produtos)
console.log('=====================================')

cust.adicionarProduto(p1)
cust.adicionarProduto(p2)
console.log(cust.acessoPainel())
console.log('Carrinho do cliente:')
console.log(cust.carrinho)
const pedido = new Pedido(cust, cust.carrinho)
console.log(`Valor total do pedido ${pedido.calcularTotal()}`)


