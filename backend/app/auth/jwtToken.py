import jwt
from functools import wraps
from datetime import datetime,timedelta,timezone
from flask import request,jsonify
SECRET_KEY ="Kanchanadevi@143"
ALGORITHM = "HS256"

def jwt_generate(user_id,name,email,role):
    now = datetime.now(timezone.utc)
    payload = {
            "user_id":user_id,
            "name":name,
            "email":email,
            "role":role,
            "iat":now,
            "exp":now + timedelta(hours=3),
    }
    token = jwt.encode(payload,SECRET_KEY,algorithm=ALGORITHM)
    return token

def verify_jwt(token):
    try:
        payload = jwt.decode(token,SECRET_KEY,algorithms=[ALGORITHM])
        return {"value":True , "data":payload}

    except jwt.ExpiredSignatureError:
        return {"value":False , "message":"Token has expired"}

    except jwt.InvalidTokenError:
        return {"value":False , "message":"Invalid Token"}

def token_required(f):
    @wraps(f)
    def decorated(*val,**value):
        auth_header = request.headers.get("Authorization","")

        if not auth_header.startswith("Bearer "):
            return jsonify({"error":"token is missing"}),401

        token = auth_header.split(" ")[1]
        result = verify_jwt(token)

        if not result["value"]:
            return jsonify({"error":result["message"]}),401

        return f(result["data"],*val,**value)
    return decorated

def role_required(*allowed_roles):
    def wrapper(f):
        @wraps(f)
        def decorated(current_user, *val, **value):
            if current_user.get("role") not in allowed_roles:
                return jsonify({"error": "Access denied"}), 403
            return f(current_user, *val, **value)
        return decorated
    return wrapper