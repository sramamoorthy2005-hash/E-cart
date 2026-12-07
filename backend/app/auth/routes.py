from flask import Blueprint,jsonify,request
from . import jwtToken
from werkzeug.security import generate_password_hash,check_password_hash

auth_bp =Blueprint("auth",__name__)

users={
    1:{"id":1,"name":"Ram","email":"sramamoorthy2005@gmail.com","password":generate_password_hash("442006"),"role":"admin","seller_status": "none",
        "seller_profile": None,}
}


def format_user(user):
    return {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "seller_status": user["seller_status"],
        "seller_profile": user["seller_profile"],
    }

@auth_bp.post('/register')
def register():
    data = request.get_json(silent=True)
    if not isinstance(data,dict):
        return jsonify({"error":"JSON object is required"}),400

    name=data.get("user_name")
    email=data.get("user_email")
    password=data.get("user_password")
    role=data.get("user_role","user")

    errors={}
    if not isinstance (name,str) or not name.strip():
        errors["user_name"]="Name is required"
        # return jsonify({"error":"name is required"}),400

    if not isinstance (email,str) or not  email.strip():
        errors["user_email"] = "Email is required"
        # return jsonify({"error":"email is required"}),400
    else:
         clean_email = email.strip().lower()
         if "@" not in clean_email:
            errors["user_email"] = "Enter a valid Email"
         elif any( e["email"]==clean_email for e in users.values()):
            errors["user_email"] = "Email is Already registered"
            # return jsonify({"error":"The email is already registered"}),409

    if not isinstance (password,str) or not password.strip():
        errors["user_password"] = "Password is required"
        # return jsonify({"error":"password is required"}),400
    elif len(password)<6:
        errors["user_password"] = "password is at least 6 character"

    if role not in ['user','seller']:
        errors["user_role"] = "role is required"
        # return jsonify({"error":"role is required"}),400
    if errors:
        return jsonify({"errors":errors}),400


    new_id = max(users.keys() , default=0)+1

    users[new_id]={
    "id":new_id,
    "name":name.strip(),
    "email":clean_email,
    "password":generate_password_hash(password),
    "role": "user",
    "seller_status": "none",
    "seller_profile": None,
    }



    return(
    jsonify({
    "message":"register Successfully",
    "user": format_user(users[new_id]),
}),201
    )

@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True)
    if not isinstance(data,dict):
        return jsonify({"error":"JSON object is required"}),400

    email=data.get("user_email")
    password=data.get("user_password")
    errors={}


    if not isinstance(email,str) or not email.strip():
        errors['user_email']="email is required"
        # return jsonify({"error":"email is required"}),400

    if not isinstance(password,str) or not password.strip():
        errors['user_password']="password is required"
        # return jsonify({"error":"password is required"}),400

    if errors:
        return jsonify({"errors":errors}),400
    clean_email=email.strip().lower()
    user=None

    for person in users.values():
     if person["email"]==clean_email:
         user=person
         break

    if user is None:
        return jsonify({"error":{"user_email":"The email is wrong or not registerd"}}),401
    if not check_password_hash(user["password"],password):
        return jsonify({"error":{"user_password":"the password is wrong"}}),401

    token = jwtToken.jwt_generate(user["id"],user["name"],user["email"],user["role"])

    return jsonify({
        "message":"Login Successfully",
        "token":token,
        "user": format_user(user)
     }),200


@auth_bp.post("/seller_register")
@jwtToken.token_required
def seller_register(current_user):
    user = users.get(current_user["user_id"])
    if not user:
        return jsonify({"error": "User not found"}), 404

    if user["role"] == "admin":
        return jsonify({"error": "Admin cannot register as seller"}), 400
    if user["seller_status"] == "approved":
        return jsonify({"error": "You are already an approved seller"}), 400
    if user["seller_status"] == "pending":
        return jsonify({"error": "Your seller request is already pending"}), 400

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "JSON object is required"}), 400

    shop_name = data.get("shop_name")
    phone = data.get("phone")
    address = data.get("address")

    errors = {}
    if not isinstance(shop_name, str) or not shop_name.strip():
        errors["shop_name"] = "Shop name is required"
    if not isinstance(phone, str) or not phone.strip().isdigit() or len(phone.strip()) != 10:
        errors["phone"] = "Valid 10-digit phone number is required"
    if not isinstance(address, str) or not address.strip():
        errors["address"] = "Shop address is required"

    if errors:
        return jsonify({"errors": errors}), 400

    user["seller_profile"] = {
        "shop_name": shop_name.strip(),
        "phone": phone.strip(),
        "address": address.strip(),
    }
    user["seller_status"] = "pending"

    return jsonify({
        "message": "Successfully Registered",
        "user": format_user(user),
    }), 200



@auth_bp.get("/admin/seller_requests")
@jwtToken.token_required
@jwtToken.role_required("admin")
def get_seller_requests(current_user):
    pending_list = [
        format_user(u) for u in users.values() if u["seller_status"] == "pending"
    ]
    return jsonify({
        "count": len(pending_list),
        "requests": pending_list,
    }), 200


@auth_bp.patch("/admin/seller_requests/<int:target_user_id>")
@jwtToken.token_required
@jwtToken.role_required("admin")
def handle_seller_request(current_user, target_user_id):
    target_user = users.get(target_user_id)
    if not target_user:
        return jsonify({"error": "User not found"}), 404

    if target_user["seller_status"] != "pending":
        return jsonify({"error": "No pending request for this user"}), 400

    data = request.get_json(silent=True) or {}
    action = data.get("action")

    if action == "approve":
        target_user["role"] = "seller"
        target_user["seller_status"] = "approved"
        message = f"{target_user['name']} approved as seller"
    elif action == "reject":
        target_user["seller_status"] = "rejected"
        message = f"{target_user['name']} seller request rejected"
    else:
        return jsonify({"error": "action must be 'approve' or 'reject'"}), 400

    return jsonify({
        "message": message,
        "user": format_user(target_user),
    }), 200


@auth_bp.post("/seller_logout")
@jwtToken.token_required
@jwtToken.role_required("seller")
def seller_logout(current_user):
    user = users.get(current_user["user_id"])
    if not user:
        return jsonify({"error": "User not found"}), 404

    user["role"] = "user"

    fresh_token = jwtToken.jwt_generate(
        user["id"], user["name"], user["email"], user["role"]
    )

    return jsonify({
        "message": "Logged out from seller mode",
        "token": fresh_token,
        "user": format_user(user),
    }), 200



@auth_bp.post("/seller_login")
@jwtToken.token_required
def seller_login(current_user):
    user = users.get(current_user["user_id"])
    if not user:
        return jsonify({"error": "User not found"}), 404

    if user["seller_status"] != "approved":
        return jsonify({"error": "Your seller account is not approved"}), 403

    data = request.get_json(silent=True) or {}
    phone = data.get("phone")
    password = data.get("password")

    if not phone or not password:
        return jsonify({"error": "Phone and password are required"}), 400

    saved_phone = (user.get("seller_profile") or {}).get("phone")
    if str(phone).strip() != saved_phone:
        return jsonify({"error": "Registered shop phone number is wrong"}), 401

    if not check_password_hash(user["password"], password):
        return jsonify({"error": "Password is wrong"}), 401

    user["role"] = "seller"

    fresh_token = jwtToken.jwt_generate(
        user["id"], user["name"], user["email"], user["role"]
    )

    return jsonify({
        "message": "Seller login successful",
        "token": fresh_token,
        "user": format_user(user),
    }), 200



@auth_bp.get("/me")
@jwtToken.token_required
def get_me(current_user):
    user = users.get(current_user["user_id"])
    if not user:
        return jsonify({"error": "User not found"}), 404

    fresh_token = jwtToken.jwt_generate(
        user["id"], user["name"], user["email"], user["role"]
    )

    return jsonify({
        "message": "Token is valid",
        "token": fresh_token,
        "user": format_user(user),
    }), 200

