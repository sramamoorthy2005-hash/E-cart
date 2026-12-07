from flask import Flask
from flask_cors import CORS
from .products.routes import products_bp
from .auth.routes import auth_bp
from .cart.routes import cart_bp

app =Flask(__name__)
CORS(app)

app.register_blueprint(products_bp)
app.register_blueprint(auth_bp , url_prefix="/auth")
app.register_blueprint(cart_bp, url_prefix="/cart")
