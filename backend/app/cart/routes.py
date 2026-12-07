from flask import Blueprint,jsonify,request
from app.auth.jwtToken import token_required
from app.products.routes import products

cart_bp = Blueprint("cart",__name__)

carts={}

def build_cart(user_id):
    user_cart = carts.get(user_id,{})
    cart_items=[]
    total_price=0
    total_items=0

    for product_id,qty in user_cart.items():
        product = products.get(product_id)
        if not product:
            continue
        subtotal = product["price"]*qty
        total_price +=subtotal
        total_items +=qty

        cart_items.append({
            "id":product_id,
            "title":product["title"],
            "img":product.get("img",""),
            "price":product["price"],
            "quantity":qty,
            "subtotal":subtotal,
        })

    return{
        "cart": cart_items,
        "total_items": total_items,
        "total_price": total_price
        }


@cart_bp.post('/add_cart')
@token_required
def addCart(current_user):
    user_id =current_user["user_id"]

    data = request.get_json(silent=True) or {}
    product_id = data.get("product_id")
    qty = data.get("quantity", 1)

    if product_id is None:
        return jsonify({"error": "product_id is required"}), 400

    try:
        product_id = int(product_id)
        qty = int(qty)
    except (ValueError, TypeError):
        return jsonify({"error": "product_id and quantity must be numbers"}), 400

    if qty <= 0:
        return jsonify({"error": "Quantity must be greater than 0"}), 400

    product = products.get(product_id)
    if not product:
        return jsonify({"error": "Product not found"}), 404

    user_cart = carts.setdefault(user_id, {})
    user_cart[product_id] = user_cart.get(product_id, 0) + qty

    return jsonify({
        "message": f"{product['title']} added to cart",
        **build_cart(user_id),
    }), 200

@cart_bp.patch('/update_cart')
@token_required
def update_cart(current_user):
    user_id =current_user["user_id"]

    data = request.get_json(silent=True) or {}
    product_id = data.get("product_id")
    qty = data.get("quantity")

    if product_id is None or qty is None:
        return jsonify({"error":"product_id and  qty is required "}),400

    user_cart = carts.setdefault(user_id , {})
    title = products.get(product_id,{}).get("title","product")

    if qty<=0:
        if product_id not in user_cart:
            return jsonify({"error":"product not in cart"}),404
        del user_cart[product_id]
        message = f"{title} removed from cart"
    else:
        if product_id not in products:
            return jsonify({"error":"product not found"}),404
        user_cart[product_id] = qty
        message = f"{title} quantity updated"

    return jsonify({
        "message": message,
        **build_cart(user_id),
    }), 200