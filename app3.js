const inventario = [
    {
        "Producto": "Celular",
        "Marca": "Apple", 
        "Modelo": "iPhone 17 Pro Max", 
        "Color":"Blanco"
    },
    {
        "Producto": "Cuaderno",
        "Marca" : "Norma", 
        "Cantidad Hojas": 100, 
        "Estilo": "Cuadriculado" 
    },
    {
        "Producto": "Televisor",
        "Marca": "LG", 
        "Pulgadas" : 80,
        "Resolucion" : ["HD", "Full HD", "4K/UHD" ]}]

for(let objeto of inventario){   
    console.log(objeto.Producto);
}