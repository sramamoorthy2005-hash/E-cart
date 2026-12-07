from flask import Blueprint,jsonify,request

products_bp =Blueprint("products",__name__)

products = {
    1:{
        "id":1,
        "title":"Orange",
        "img":'https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        "price":50
    },
    2:{
        "id":2,
        "title":"Graps",
        "img":'https://images.unsplash.com/photo-1638179551672-695b49e59f18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        "price":120
    },
    3:{
        "id":3,
        "title":"JackFruit",
        "img":'https://images.unsplash.com/photo-1714045784314-8cece7943bda?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        "price":100
    }
}

@products_bp.get('/products')
def get_all_product():
    all_products = list(products.values())
    return jsonify({
        "message": "producs fetch successfully",
        "products":all_products
    }
    ),200

