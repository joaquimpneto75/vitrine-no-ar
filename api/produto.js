const produtos = [
  {
    id: 1,
    title: 'Caneca do programador',
    price: 39.9,
    image: 'https://down-br.img.susercontent.com/file/sg-11134201-7rbng-lnsodofk74j475'
  },
  {
    id: 2,
    title: 'Camiseta Olá, mundo',
    price: 59.9,
    image: 'https://montink.com/loja-progmatico10/camisa-hello-world-preta-mhmbb'
  }
];

export function GET() {
  return Response.json(produtos);
}