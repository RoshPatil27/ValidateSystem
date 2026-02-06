import re
import random
import string
import qrcode
from database import users_collection
from Models import User


class Validator:
    @staticmethod
    def email(email):
        return re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', email)

    @staticmethod
    def phone(phone):
        return re.match(r'^[6-9]\d{9}$', phone)

    @staticmethod
    def password(password):
        return (
            len(password) >= 8 and
            re.search(r'[A-Z]', password) and
            re.search(r'[a-z]', password) and
            re.search(r'\d', password) and
            re.search(r'[!@#$%^&*]', password)
        )


class Generator:
    @staticmethod
    def password(length=12):
        chars = string.ascii_letters + string.digits + "!@#$%^&*"
        return ''.join(random.choice(chars) for _ in range(length))

    @staticmethod
    def qr(data, filename="qr.png"):
        img = qrcode.make(data)
        img.save(filename)
        return filename


class UserController:
    @staticmethod
    def register(data):
        email = data["email"]
        phone = data["phone"]
        password = data["password"]

        if not Validator.email(email):
            return {"error": "Invalid email"}

        if not Validator.phone(phone):
            return {"error": "Invalid phone"}

        if not Validator.password(password):
            return {"error": "Weak password"}

        user = User(email, phone, password)
        users_collection.insert_one(user.to_dict())
        return {"message": "User registered"}
